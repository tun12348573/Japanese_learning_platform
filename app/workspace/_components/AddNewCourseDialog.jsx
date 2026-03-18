import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Loader2Icon, Sparkle } from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";
import { useRouter } from "next/navigation";

function AddNewCourseDialog({ children }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    noOfChapter: 1,
    includeVideo: false,
    level: "",
    category: "",
  });

  const router = useRouter();

  const onHandleInputChange = (field, value) => {
    setFormData((prevData) => ({ ...prevData, [field]: value }));
    console.log(formData);
  };

  const onGenerate = async () => {
    console.log(formData);
    const courseId = uuidv4();
    try {
      setLoading(true);
      const result = await axios.post("/api/generate_course_layout", {
        ...formData,
        courseId: courseId,
      });
      console.log(result.data);
      setLoading(false);
      router.push("/workspace/edit-course/" + result.data?.courseId);
    } catch (e) {
      setLoading(false);
      console.log(e);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-center">
            Tạo khóa học mới bằng AI
          </DialogTitle>
          <DialogDescription asChild>
            <div className="flex flex-col gap-4 mt-3">
              <div>
                <label>Tên khóa học</label>
                <Input
                  placeholder="Nhập tên khóa học"
                  onChange={(event) =>
                    onHandleInputChange("name", event?.target.value)
                  }
                />
              </div>
              <div>
                <label>Mô tả khóa học (không bắt buộc)</label>
                <Textarea
                  placeholder="Nhập mô tả cho khóa học"
                  onChange={(event) =>
                    onHandleInputChange("description", event?.target.value)
                  }
                />
              </div>
              <div>
                <label>Số chương</label>
                <Input
                  placeholder="Nhập số chương"
                  type="number"
                  onChange={(event) =>
                    onHandleInputChange("noOfChapters", event?.target.value)
                  }
                />
              </div>
              <div className="flex gap-3 items-center">
                <label>Bao gồm video</label>
                <Switch
                  onCheckedChange={() =>
                    onHandleInputChange("includeVideo", !formData?.includeVideo)
                  }
                />
              </div>
              <div>
                <label>Trình độ</label>
                <Select
                  onValueChange={(value) => onHandleInputChange("level", value)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Chọn trình độ" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="N1">N1 - Cao cấp</SelectItem>
                    <SelectItem value="N2">N2 - Trung cao</SelectItem>
                    <SelectItem value="N3">N3 - Trung bình</SelectItem>
                    <SelectItem value="N4">N4 - Sơ trung</SelectItem>
                    <SelectItem value="N5">N5 - Cơ bản</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label>Danh mục</label>
                <Input
                  placeholder="Nhập danh mục khóa học"
                  onChange={(event) =>
                    onHandleInputChange("category", event?.target.value)
                  }
                />
              </div>
              <div className="mt-5">
                <Button
                  className={"w-full"}
                  onClick={onGenerate}
                  disabled={loading}
                >
                  {loading ? (
                    <Loader2Icon className="animate-spin" />
                  ) : (
                    <Sparkle />
                  )}
                  {loading ? "Đang tạo khóa học..." : "Tạo khóa học bằng AI"}
                </Button>
              </div>
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

export default AddNewCourseDialog;
