import { Button } from "@/components/ui/button";
import axios from "axios";
import { Book, LoaderCircle, PlayCircle, Settings } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { toast } from "sonner";

function CourseCard({ course }) {
  const courseJson = course?.courseJson?.course;
  const [loading, setLoading] = useState(false);

  // Hàm xử lý đăng ký khóa học
  const onEnrollCourse = async () => {
    try {
      setLoading(true);
      const result = await axios.post("/api/enroll_course", {
        courseId: course?.cid,
      });

      console.log(result.data);

      if (result.data?.resp) {
        toast.warning("Bạn đã đăng ký khóa học này rồi");
        setLoading(false);
        return;
      } else {
        toast.success("Đăng ký khóa học thành công!");
      }

      setLoading(false);
    } catch (e) {
      toast.error("Lỗi hệ thống, vui lòng thử lại sau");
      setLoading(false);
    }
  };

  return (
    <div className="shadow rounded-2xl">
      <Image
        src={course?.bannerImageUrl}
        alt={course?.name}
        width={400}
        height={300}
        className="w-full aspect-video rounded-t-xl object-cover"
      />

      <div className="p-3 flex flex-col gap-3">
        <h2 className="font-bold text-lg">{courseJson?.name}</h2>
        <p className="line-clamp-3 text-gray-400 text-sm">
          {courseJson?.description}
        </p>

        <div className="flex justify-between items-center">
          <h2 className="flex items-center text-sm gap-2">
            <Book className="text-primary h-5 w-5" />
            {courseJson?.noOfChapters} chương
          </h2>

          {course?.courseContent?.length ? (
            <Button size="sm" onClick={onEnrollCourse} disabled={loading}>
              {loading ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                <PlayCircle />
              )}
              Tham gia khóa học
            </Button>
          ) : (
            <Link href={"/workspace/edit-course/" + course?.cid}>
              <Button size="sm" variant="outline">
                <Settings />
                Tạo khóa học
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default CourseCard;
