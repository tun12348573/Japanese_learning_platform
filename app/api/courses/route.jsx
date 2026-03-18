import { db } from "@/config/db";
import { CoursesTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { desc, eq, sql } from "drizzle-orm";
import { NextResponse } from "next/server";

async function retry(fn, retries = 10, delay = 600) {
  try {
    return await fn();
  } catch (err) {
    if (retries <= 1) throw err;
    await new Promise((res) => setTimeout(res, delay));
    return retry(fn, retries - 1, delay);
  }
}

export async function GET(req) {
  console.log("[api/courses] GET called, url=", req.url);
  const { searchParams } = new URL(req.url);
  const courseId = searchParams?.get("courseId");
  const user = await currentUser();

  try {
    if (courseId == 0) {
      const result = await retry(() =>
        db
          .select()
          .from(CoursesTable)
          .where(sql`${CoursesTable.courseContent}::jsonb != '{}'::jsonb`)
      );

      return NextResponse.json(result);
    }

    if (courseId) {
      const result = await retry(() =>
        db.select().from(CoursesTable).where(eq(CoursesTable.cid, courseId))
      );

      return NextResponse.json(result?.[0] ?? null);
    }

    // case: user course listing
    const result = await retry(() =>
      db
        .select()
        .from(CoursesTable)
        .where(
          eq(CoursesTable.userEmail, user.primaryEmailAddress?.emailAddress)
        )
        .orderBy(desc(CoursesTable.id))
    );

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      {
        error: "Không thể lấy dữ liệu sau nhiều lần thử",
        details: error.message,
      },
      { status: 500 }
    );
  }
}
