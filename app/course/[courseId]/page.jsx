"use client";
import AppHeader from "@/app/workspace/_components/AppHeader";
import React, { useEffect, useState } from "react";
import ChapterListSidebar from "../_components/ChapterListSidebar";
import ChapterContent from "../_components/ChapterContent";
import { useParams } from "next/navigation";
import axios from "axios";

function Course() {
  const { courseId } = useParams();
  const [courseInfo, setCourseInfo] = useState();
  useEffect(() => {
    GetEnrolledCourseById();
  }, []);

  const GetEnrolledCourseById = async () => {
    try {
      console.log("[Course] GET /api/enroll_course?courseId=" + courseId);
      const result = await axios.get(
        "/api/enroll_course?courseId=" + courseId,
        { withCredentials: true }
      );
      console.log("[Course] response", result.status, result.data);
      setCourseInfo(result.data);
    } catch (error) {
      console.error("[Course] GetEnrolledCourseById error:", {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
    }
  };
  return (
    <div>
      <AppHeader hideSidebar={true} />
      <div className="flex gap-10">
        <ChapterListSidebar courseInfo={courseInfo} />
        <ChapterContent
          courseInfo={courseInfo}
          refreshData={() => GetEnrolledCourseById()}
        />
      </div>
    </div>
  );
}

export default Course;
