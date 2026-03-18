"use client";
import "boxicons/css/boxicons.min.css";
import { useRouter } from "next/navigation";

const Header = () => {
  const router = useRouter();

  return (
    <header className="flex justify-between items-center py-4 pl-4 pr-6 px-4 md:pl-6 z-50 relative">
      <h1
        data-aos="fade-down"
        data-aos-easing="linear"
        data-aos-duration="1500"
        className="flex items-center gap-2 text-2xl md:text-3xl lg:text-4xl font-light m-0 cursor-pointer"
      >
        <i className="bx bxs-florist text-white"></i>
        NihonGo
      </h1>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-12">
        <a
          href="#services"
          className="text-base tracking-wider transition-colors hover:text-gray-300"
        >
          Dịch vụ
        </a>
        <a
          href="#workflow"
          className="text-base tracking-wider transition-colors hover:text-gray-300"
        >
          Quy trình
        </a>
        <a
          href="#courses"
          className="text-base tracking-wider transition-colors hover:text-gray-300"
        >
          Khóa học
        </a>
        <a
          href="#reviews"
          className="text-base tracking-wider transition-colors hover:text-gray-300"
        >
          Đánh giá
        </a>
      </nav>

      <button
        onClick={() => router.push("/sign-in")}
        className="hidden md:block bg-[#a7a7a7] text-black py-3 px-8 rounded-full border-none font-medium transition-all duration-500 hover:bg-white cursor-pointer z-50"
      >
        Đăng nhập
      </button>
    </header>
  );
};

export default Header;