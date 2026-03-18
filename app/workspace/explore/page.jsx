"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUser } from "@clerk/nextjs";
import axios from "axios";
import { Search } from "lucide-react";
import React, { useEffect, useState } from "react";
import CourseCard from "../_components/CourseCard";
import { Skeleton } from "@/components/ui/skeleton";

function Explore() {
  const [courseList, setCourseList] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]); // danh sách sau khi lọc
  const [searchTerm, setSearchTerm] = useState(""); // từ khóa tìm kiếm
  const { user } = useUser();

  useEffect(() => {
    if (user) GetCourseList();
  }, [user]);

  // 🧩 Lấy danh sách khóa học
  const GetCourseList = async () => {
    const result = await axios.get("/api/courses?courseId=0");
    console.log(result.data);
    setCourseList(result.data);
    setFilteredCourses(result.data); // gán mặc định
  };

  // 🔍 Hàm xử lý tìm kiếm
  const handleSearch = () => {
    if (!searchTerm.trim()) {
      setFilteredCourses(courseList); // nếu ô tìm kiếm rỗng → hiển thị toàn bộ
      return;
    }

    const filtered = courseList.filter((course) => {
      const courseJson = course?.courseJson?.course;
      const name = courseJson?.name?.toLowerCase() || "";
      const description = courseJson?.description?.toLowerCase() || "";
      const keyword = searchTerm.toLowerCase();

      return name.includes(keyword) || description.includes(keyword);
    });

    setFilteredCourses(filtered);
  };

  // Gõ realtime (nếu muốn chỉ tìm khi nhấn nút, bỏ useEffect này)
  useEffect(() => {
    handleSearch();
  }, [searchTerm]);

  return (
    <div>
      <h2 className="font-bold text-3xl mb-6">Khám phá khóa học</h2>

      {/* Ô tìm kiếm */}
      <div className="flex gap-5 max-w-md">
        <Input
          placeholder="Tìm kiếm khóa học..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Button onClick={handleSearch}>
          <Search className="mr-2" />
          Tìm kiếm
        </Button>
      </div>

      {/* Danh sách khóa học */}
      <div className="grid mt-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredCourses.length > 0
          ? filteredCourses.map((course, index) => (
              <CourseCard
                course={course}
                key={index}
                refreshData={GetCourseList}
              />
            ))
          : [0, 1, 2, 3].map((item, index) => (
              <Skeleton className="w-full h-[240px]" key={index} />
            ))}
      </div>
    </div>
  );
}

export default Explore;
