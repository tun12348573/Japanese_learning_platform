import { db } from "@/config/db";
import { CoursesTable, enrollCourseTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { and, desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

// ------------------------------
// Retry helper
// ------------------------------
async function retry(fn, retries = 10, delay = 600) {
  try {
    return await fn();
  } catch (err) {
    if (retries <= 1) throw err;
    await new Promise((res) => setTimeout(res, delay));
    return retry(fn, retries - 1, delay);
  }
}

// ------------------------------
// POST — Enroll course
// ------------------------------
export async function POST(req) {
  const { courseId } = await req.json();
  const user = await currentUser();

  try {
    // Check if enrolled
    const enrollCourse = await retry(() =>
      db
        .select()
        .from(enrollCourseTable)
        .where(
          and(
            eq(
              enrollCourseTable.userEmail,
              user?.primaryEmailAddress.emailAddress
            ),
            eq(enrollCourseTable.cid, courseId)
          )
        )
    );

    if (enrollCourse.length === 0) {
      const result = await retry(() =>
        db
          .insert(enrollCourseTable)
          .values({
            cid: courseId,
            userEmail: user.primaryEmailAddress?.emailAddress,
          })
          .returning(enrollCourseTable)
      );
      return NextResponse.json(result);
    }

    return NextResponse.json({ resp: "Already enrolled" });
  } catch (error) {
    return NextResponse.json(
      { error: "Không thể enroll sau nhiều lần thử", details: error.message },
      { status: 500 }
    );
  }
}

// ------------------------------
// GET — Get enrolled course(s)
// ------------------------------
export async function GET(req) {
  console.log("[api/enroll_course] GET called, url=", req.url);
  const user = await currentUser();
  const { searchParams } = new URL(req.url);
  const courseId = searchParams.get("courseId");

  try {
    if (courseId) {
      const result = await retry(() =>
        db
          .select()
          .from(CoursesTable)
          .innerJoin(
            enrollCourseTable,
            eq(CoursesTable.cid, enrollCourseTable.cid)
          )
          .where(
            and(
              eq(
                enrollCourseTable.userEmail,
                user?.primaryEmailAddress.emailAddress
              ),
              eq(enrollCourseTable.cid, courseId)
            )
          )
      );

      return NextResponse.json(result[0] ?? null);
    }

    // Get all courses user enrolled
    const result = await retry(() =>
      db
        .select()
        .from(CoursesTable)
        .innerJoin(
          enrollCourseTable,
          eq(CoursesTable.cid, enrollCourseTable.cid)
        )
        .where(
          eq(
            enrollCourseTable.userEmail,
            user?.primaryEmailAddress.emailAddress
          )
        )
        .orderBy(desc(enrollCourseTable.id))
    );

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      {
        error: "Không thể lấy danh sách enroll sau nhiều lần thử",
        details: error.message,
      },
      { status: 500 }
    );
  }
}

// ------------------------------
// PUT — Update completed chapters
// ------------------------------
export async function PUT(req) {
  const { completedChapter, courseId } = await req.json();
  const user = await currentUser();

  try {
    const result = await retry(() =>
      db
        .update(enrollCourseTable)
        .set({ completedChapters: completedChapter })
        .where(
          and(
            eq(
              enrollCourseTable.userEmail,
              user?.primaryEmailAddress.emailAddress
            ),
            eq(enrollCourseTable.cid, courseId)
          )
        )
        .returning(enrollCourseTable)
    );

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      {
        error: "Không thể cập nhật tiến độ sau nhiều lần thử",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
