"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";
import EnrollCourseCard from "./EnrollCourseCard";

function EnrollCourseList() {
  const [enrolledCourseList, setEnrolledCourseList] = useState([]);

  useEffect(() => {
    GetEnrolledCourse();
  }, []);

  const GetEnrolledCourse = async () => {
    try {
      console.log("[EnrollCourseList] GET /api/enroll_course");
      const result = await axios.get("/api/enroll_course", {
        withCredentials: true,
      });
      console.log("[EnrollCourseList] response", result.status, result.data);
      setEnrolledCourseList(result.data);
    } catch (error) {
      console.error("[EnrollCourseList] error:", {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
      });
    }
  };

  return (
    enrolledCourseList?.length > 0 && (
      <div className="mt-5">
        <h2 className="font-bold text-xl">Tiếp tục học</h2>
        <div className="grid mt-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5">
          {enrolledCourseList?.map((course, index) => (
            <EnrollCourseCard
              key={index}
              course={course?.courses}
              enrollCourse={course?.enrollCourse}
            />
          ))}
        </div>
      </div>
    )
  );
}

export default EnrollCourseList;
