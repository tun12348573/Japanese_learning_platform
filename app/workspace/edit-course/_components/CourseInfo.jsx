import { Button } from "@/components/ui/button";
import axios from "axios";
import {
  Book,
  Clock,
  Loader2Icon,
  PlayCircle,
  Settings,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "sonner";

function CourseInfo({ course, viewCourse }) {
  const courseLayout = course?.courseJson?.course;
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const GenerateCourseContent = async () => {
    setLoading(true);
    try {
      const result = await axios.post("/api/generate_course_content", {
        courseJson: courseLayout,
        courseTitle: course?.name,
        courseId: course?.cid,
      });
      console.log(result.data);
      setLoading(false);
      router.replace("/workspace");
      toast.success("Course Generated successfully");
    } catch (e) {
      console.log(e);
      setLoading(false);
      toast.error("Server Side error, Try again");
    }
  };
  return (
    <div className=" md:flex gap-5 justify-between p-5 rounded-2xl shadow">
      <div className="flex flex-col gap-3">
        <h2 className="font-bold text-3xl">{courseLayout?.name}</h2>
        <p className="line-clamp-2 text-gray-500">
          {courseLayout?.description}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="flex items-center gap-5 p-3 rounded-lg shadow">
            <Clock className="text-blue-500" />
            <section>
              <h2 className="font-bold">Thời lượng</h2>
              <h2>2 Tiếng</h2>
            </section>
          </div>
          <div className="flex items-center gap-5 p-3 rounded-lg shadow">
            <Book className="text-green-500" />
            <section>
              <h2 className="font-bold">Chương</h2>
              <h2>{course?.noOfChapters}</h2>
            </section>
          </div>
          <div className="flex items-center gap-5 p-3 rounded-lg shadow">
            <TrendingUp className="text-red-500" />
            <section>
              <h2 className="font-bold">Mức độ khó</h2>
              <h2>{course?.level}</h2>
            </section>
          </div>
        </div>
        {!viewCourse ? (
          <Button
            className="max-w-lg"
            onClick={GenerateCourseContent}
            disabled={loading}
          >
            {loading ? <Loader2Icon className="animate-spin" /> : <Settings />}
            Tạo nội dung
          </Button>
        ) : (
          <Link href={"/course/" + course?.cid}>
            <Button>
              <PlayCircle /> Tiếp tục học
            </Button>
          </Link>
        )}
      </div>
      <Image
        src={course?.bannerImageUrl}
        alt={"banner Image"}
        width={200}
        height={200}
        className="w-full mt-5 md:mt-0 object-cover aspect-auto h-[240px] rounded-2xl"
      />
    </div>
  );
}

export default CourseInfo;
