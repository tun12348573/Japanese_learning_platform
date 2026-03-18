import { NextResponse } from "next/server";
import { ai } from "../generate_course_layout/route";
import axios from "axios";
import { db } from "@/config/db";
import { eq } from "drizzle-orm";
import { CoursesTable } from "@/config/schema";

const PROMPT = `Depends on Chapter name and Topic Generate content for each topic in HTML
and give response in JSON format.

Schema: {
  chapterName: <>,
  {
    topic: <>,
    content: <>
  }
}

User Input:
`;

export async function POST(req) {
  const { courseJson, courseTitle, courseId } = await req.json();
  console.log("[generate_course_content] POST called:", {
    courseId,
    courseTitle,
    chapters: courseJson?.chapters?.length,
  });

  // If course already has generated content, return it to avoid re-generating
  try {
    const existing = await db
      .select()
      .from(CoursesTable)
      .where(eq(CoursesTable.cid, courseId));
    if (
      existing?.[0]?.courseContent &&
      Object.keys(existing[0].courseContent).length > 0
    ) {
      console.log(
        "[generate_course_content] Found existing courseContent, returning existing result to avoid re-generation"
      );
      return NextResponse.json({
        courseName: existing[0].name,
        CourseContent: existing[0].courseContent,
      });
    }
  } catch (err) {
    console.warn(
      "[generate_course_content] db lookup failed; continuing to generate",
      err.message || err
    );
  }
  // Simple concurrency control: process chapters sequentially to avoid hitting rate
  // limits when using the free-tier model (gemini-2.5-pro).
  const chapters = courseJson?.chapters || [];
  const CourseContent = [];

  // Helper to sleep
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // Generate with retry/backoff for 429 RESOURCE_EXHAUSTED
  async function generateWithRetry({
    model,
    config,
    contents,
    maxRetries = 3,
  }) {
    let attempt = 0;
    let backoff = 1000; // start with 1s
    while (attempt < maxRetries) {
      try {
        const response = await ai.models.generateContent({
          model,
          config,
          contents,
        });
        return response;
      } catch (err) {
        const code = err?.status || err?.error?.code || err?.error?.status;
        // If it's a quota error (429), respect retryDelay if present and backoff
        if (code === 429 || code === "RESOURCE_EXHAUSTED") {
          // try to get retry delay from err.error.details RetryInfo
          let retryDelayMs = backoff;
          try {
            const retryInfo = err?.error?.details?.find(
              (d) => d["@type"] && d["@type"].includes("RetryInfo")
            );
            const retryDelay =
              retryInfo?.retryDelay || retryInfo?.retryDelay?.value;
            // retryDelay may be a string like '3s' or object
            if (typeof retryDelay === "string" && retryDelay.endsWith("s")) {
              retryDelayMs = parseFloat(retryDelay) * 1000;
            }
          } catch (parseErr) {
            // fallback to backoff
          }
          console.warn(
            "[generateWithRetry] quota exceeded, retrying after",
            retryDelayMs,
            "ms",
            "attempt",
            attempt + 1
          );
          await sleep(retryDelayMs);
          attempt += 1;
          backoff *= 2; // exponential backoff
          continue;
        }

        // For other errors we don't retry
        throw err;
      }
    }
    // If we exhaust retries treat as resource exhausted
    const err = new Error("Max retries reached for AI model generation");
    err.code = 429;
    throw err;
  }

  for (const chapter of chapters) {
    const config = {
      responseMimeType: "text/plain",
    };
    const model = "gemini-2.5-pro";
    const contents = [
      {
        role: "user",
        parts: [
          {
            text: PROMPT + JSON.stringify(chapter),
          },
        ],
      },
    ];
    let response;
    try {
      response = await generateWithRetry({
        model,
        config,
        contents,
        maxRetries: 3,
      });
    } catch (err) {
      // If we hit rate limits and can't recover, return 429 to the client
      console.error(
        "[generate_course_content] failed to generate content for chapter",
        chapter?.chapterName,
        err
      );
      if (err?.code === 429 || err?.status === 429) {
        return NextResponse.json(
          { error: "Quota exceeded, please retry later" },
          { status: 429 }
        );
      }
      return NextResponse.json(
        { error: err?.message || "Generation failed" },
        { status: 500 }
      );
    }
    console.log(response.candidates[0].content.parts[0].text);
    const RawResp = response.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const RawJson = RawResp.replace("```json", "").replace("```", "");
    let JSONResp = {};
    try {
      JSONResp = JSON.parse(RawJson);
    } catch (parseErr) {
      console.warn(
        "[generate_course_content] Failed to parse JSON for chapter",
        chapter?.chapterName,
        parseErr?.message || parseErr
      );
      JSONResp = { rawText: RawResp };
    }

    //Lay video youtube

    let youtubeData = [];
    try {
      youtubeData = await GetYoutubeVideo(chapter?.chapterName);
    } catch (ytErr) {
      console.warn(
        "[generate_course_content] Failed to get youtube video for",
        chapter?.chapterName,
        ytErr?.message || ytErr
      );
      youtubeData = [];
    }
    console.log({
      youtubeVideo: youtubeData,
      courseData: JSONResp,
    });
    CourseContent.push({ youtubeVideo: youtubeData, courseData: JSONResp });
    // Wait a short moment between calls to avoid hitting rate limit when using free-tier model
    await sleep(300);
  }

  //Luu vao database
  const dbResp = await db
    .update(CoursesTable)
    .set({
      courseContent: CourseContent,
    })
    .where(eq(CoursesTable.cid, courseId));

  return NextResponse.json({
    courseName: courseTitle,
    CourseContent: CourseContent,
  });
}

const YOUTUBE_BASE_URL = "https://www.googleapis.com/youtube/v3/search";
const GetYoutubeVideo = async (topic) => {
  const params = {
    part: "snippet",
    q: topic,
    maxResults: 4,
    type: "video",
    key: process.env.YOUTUBE_API_KEY,
  };
  const resp = await axios.get(YOUTUBE_BASE_URL, { params });
  const youtubeVideoListResp = resp.data.items;
  const youtubeVideoList = [];
  youtubeVideoListResp.forEach((item) => {
    const data = {
      videoId: item.id?.videoId,
      title: item?.snippet?.title,
    };
    youtubeVideoList.push(data);
  });
  console.log("youtubeVideoList", youtubeVideoList);
  return youtubeVideoList;
};
