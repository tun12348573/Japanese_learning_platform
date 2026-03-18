"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import AddNewCourseDialog from "./AddNewCourseDialog";
import axios from "axios";
import { useUser } from "@clerk/nextjs";
import CourseCard from "./CourseCard";

function CourseList() {
  const [courseList, setCourseList] = useState([]);
  const { user } = useUser();

  useEffect(() => {
    user && GetCourseList();
  }, [user]);

  const GetCourseList = async () => {
    try {
      console.log('[CourseList] GET /api/courses');
      const result = await axios.get("/api/courses", { withCredentials: true });
      console.log('[CourseList] response', result.status, result.data);
      setCourseList(result.data);
    } catch (err) {
      console.error('[CourseList] GetCourseList error:', {
        message: err.message,
        status: err.response?.status,
        data: err.response?.data,
      });
    }
  };

  return (
    <div className="mt-10">
      <h2 className="font-bold text-xl">Danh sách khóa học</h2>

      {courseList.length === 0 ? (
        <div className="flex p-7 items-center justify-center flex-col border rounded-xl mt-2 bg-secondary">
          <Image
            src={"/online-education.png"}
            alt="edu"
            width={100}
            height={80}
          />
          <h2 className="my-2 text-xl font-bold text-center">
            Có vẻ như bạn chưa tạo khóa học nào
          </h2>
          <AddNewCourseDialog>
            <Button>+ Tạo khóa học đầu tiên của bạn</Button>
          </AddNewCourseDialog>
        </div>
      ) : (
        <div className="grid mt-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5">
          {courseList?.map((course, index) => (
            <CourseCard course={course} key={index} />
          ))}
        </div>
      )}
    </div>
  );
}

export default CourseList;
