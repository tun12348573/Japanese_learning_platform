import { BotMessageSquare } from "lucide-react";
import { BatteryCharging } from "lucide-react";
import { Fingerprint } from "lucide-react";
import { ShieldHalf } from "lucide-react";
import { PlugZap } from "lucide-react";
import { GlobeLock } from "lucide-react";

export const navItems = [
  { label: "Features", href: "#services" }, // trỏ đúng đến ID
  { label: "Workflow", href: "#workflow" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#reviews" },
];

export const testimonials = [
  {
    text: "AI Sensei giúp mình vượt qua JLPT N4 trong 3 tháng. Cách giải thích cực kỳ dễ hiểu và có ví dụ thực tế.",
    user: "Nguyễn Minh Tài",
    company: "Sinh viên CNTT",
    image: "/assets/profile-pictures/user1.jpg",
  },
  {
    text: "Mình luyện giao tiếp với AI 15–20 phút mỗi ngày. Tự tin nói chuyện với người Nhật hơn hẳn.",
    user: "Phương Anh",
    company: "Nhân viên văn phòng",
    image: "/assets/profile-pictures/user2.jpg",
  },
  {
    text: "Flashcard SRS đỉnh thật sự, từ vựng nhớ lâu, không bị quên sau 2–3 ngày như cách học cũ.",
    user: "Lê Nhật Hoàng",
    company: "JLPT N3",
    image: "/assets/profile-pictures/user3.jpg",
  },
  {
    text: "Bài luyện Kanji dễ hiểu, có phân cấp từ dễ đến khó. Mình đã chinh phục 300 kanji sau 5 tuần.",
    user: "Trần Nhật Vy",
    company: "Du học sinh",
    image: "/assets/profile-pictures/user4.jpg",
  },
  {
    text: "AI Sensei sửa phát âm từng âm tiết luôn, cảm giác giống đang nói chuyện với người bản xứ.",
    user: "Lâm Quang Huy",
    company: "Thực tập sinh Nhật Bản",
    image: "/assets/profile-pictures/user5.jpg",
  },
  {
    text: "Có lộ trình rõ ràng, từ N5 lên N3. Không bị rối như xem tài liệu trên mạng.",
    user: "Đỗ Thanh Duy",
    company: "Sinh viên Kinh tế",
    image: "/assets/profile-pictures/user6.jpg",
  },
  {
    text: "Bài luyện nghe theo chủ đề rất hợp lý, cải thiện khả năng phản xạ trong môi trường làm việc.",
    user: "Yumi Tran",
    company: "Interpreter Intern",
    image: "/assets/profile-pictures/user3.jpg",
  },
  {
    text: "Mình học tiếng Nhật để xin việc vào công ty Nhật, Sensei AI hỗ trợ phỏng vấn rất thực tế.",
    user: "Võ Hồng Sơn",
    company: "Frontend Developer",
    image: "/assets/profile-pictures/user2.jpg",
  },
  {
    text: "Các mẫu câu hội thoại đời sống rất hữu ích. Đi siêu thị, nhà ga, nhà hàng… mình không bị lúng túng nữa.",
    user: "Nguyễn Bảo Thy",
    company: "Mẹ bỉm",
    image: "/assets/profile-pictures/user5.jpg",
  },
];

export const features = [
  {
    icon: "🇯🇵",
    text: "Lộ trình học cá nhân hoá",
    description:
      "AI đánh giá đầu vào và xây dựng lộ trình từ N5 → N3 phù hợp năng lực của bạn.",
  },
  {
    icon: "🧠",
    text: "Ghi nhớ từ vựng thông minh",
    description:
      "Ứng dụng spaced repetition (SRS) + ví dụ thực tế giúp thuộc từ lâu hơn.",
  },
  {
    icon: "🎧",
    text: "Luyện nghe giao tiếp",
    description:
      "Bài nghe theo chủ đề JLPT, audio người Nhật, tốc độ tuỳ chỉnh.",
  },
  {
    icon: "🈷️",
    text: "Học Kanji theo cụm ý nghĩa",
    description:
      "Học Kanji theo bộ thủ, từ ghép và tình huống — không học vẹt.",
  },
  {
    icon: "🤖",
    text: "Hội thoại với AI Sensei",
    description:
      "Tập nói tiếng Nhật với AI, sửa phát âm & gợi ý ngữ pháp theo hoàn cảnh.",
  },
  {
    icon: "📚",
    text: "Tổng hợp tài liệu học JLPT",
    description:
      "Ngữ pháp, từ vựng, bài test N5–N3 cập nhật liên tục theo giáo trình chuẩn.",
  },
];

export const checklistItems = [
  {
    title: "Đánh giá năng lực ban đầu",
    description:
      "Bài kiểm tra đầu vào theo JLPT để xác định lộ trình phù hợp N5 → N3.",
  },
  {
    title: "Lộ trình cá nhân hóa",
    description:
      "Bài học, bài tập, kỹ năng theo năng lực từng người — AI điều chỉnh tự động.",
  },
  {
    title: "Học từ vựng thông minh",
    description:
      "Sử dụng spaced repetition (SRS) + ví dụ thực tế → nhớ lâu hơn.",
  },
  {
    title: "Hội thoại với AI Sensei",
    description:
      "Luyện nói, sửa phát âm, gợi ý ngữ pháp theo ngữ cảnh — real conversation.",
  },
  {
    title: "Luyện nghe giao tiếp",
    description:
      "Audio người Nhật bản xứ, tốc độ tuỳ chỉnh + bài nghe theo chủ đề JLPT.",
  },
  {
    title: "Theo dõi tiến độ học",
    description:
      "AI ghi nhớ toàn bộ hành trình học — báo cáo chi tiết theo từng kỹ năng.",
  },
];

export const pricingOptions = [
  {
    title: "N5 Cơ bản",
    price: "149.000 VNĐ",
    features: [
      "Lộ trình N5 miễn phí",
      "Flashcard từ vựng",
      "Bài tập ngữ pháp căn bản",
      "Hỗ trợ AI hằng ngày",
    ],
  },
  {
    title: "N4 Pro",
    price: "249.000 VNĐ",
    features: [
      "Lộ trình N4 đầy đủ",
      "Phân tích lỗi học tập bằng AI",
      "100+ bài tập luyện nghe",
      "Cộng đồng học nhóm private",
    ],
  },
  {
    title: "N3 Chuyên sâu",
    price: "Liên hệ",
    features: [
      "Lộ trình N3 nâng cao",
      "Lớp học theo mục tiêu cá nhân",
      "AI luyện đề JLPT chuẩn",
      "Giảng viên đồng hành 1-1",
    ],
  },
];

export const resourcesLinks = [
  { href: "#", text: "Getting Started" },
  { href: "#", text: "Documentation" },
  { href: "#", text: "Tutorials" },
  { href: "#", text: "API Reference" },
  { href: "#", text: "Community Forums" },
];

export const platformLinks = [
  { href: "#", text: "Features" },
  { href: "#", text: "Supported Devices" },
  { href: "#", text: "System Requirements" },
  { href: "#", text: "Downloads" },
  { href: "#", text: "Release Notes" },
];

export const communityLinks = [
  { href: "#", text: "Events" },
  { href: "#", text: "Meetups" },
  { href: "#", text: "Conferences" },
  { href: "#", text: "Hackathons" },
  { href: "#", text: "Jobs" },
];
