"use client";
import axios from "axios";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import CourseInfo from "../_components/CourseInfo";
import ChapterTopicList from "../_components/ChapterTopicList";
import { Loader2 } from "lucide-react";

function EditCourse({ viewCourse = false }) {
  const { courseId } = useParams();
  const [loading, setLoading] = useState(false);
  const [course, setCourse] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    GetCourseInfo();
  }, []);

  // 🧩 Lấy thông tin khóa học theo courseId
  const GetCourseInfo = async () => {
    try {
      setLoading(true);
      setError("");
      const result = await axios.get(`/api/courses?courseId=${courseId}`);
      console.log(result.data);
      setCourse(result.data);
    } catch (err) {
      console.error(err);
      setError("Không thể tải thông tin khóa học. Vui lòng thử lại sau!");
    } finally {
      setLoading(false);
    }
  };

  // 🌀 Hiển thị khi đang tải
  if (loading)
    return (
      <div className="flex items-center justify-center h-[300px] text-gray-600">
        <Loader2 className="animate-spin mr-2" /> Đang tải thông tin khóa học...
      </div>
    );

  // ⚠️ Hiển thị khi lỗi
  if (error)
    return (
      <div className="text-center text-red-500 mt-10 font-medium">{error}</div>
    );

  // ✅ Hiển thị giao diện khóa học
  return (
    <div className="space-y-6">
      <CourseInfo course={course} viewCourse={viewCourse} />
      <ChapterTopicList course={course} />
    </div>
  );
}

export default EditCourse;
