import Spline from "@splinetool/react-spline";
import AOS from "aos";
import "boxicons/css/boxicons.min.css";

const Hero = () => {
  return (
    <main className="flex lg:mt-20 flex-col lg:flex-row items-center justify-between min-h-[calc(90vh-6rem)]">
      <div
        data-aos="fade-right"
        data-aos-offset="300"
        data-aos-easing="ease-in-sine"
        className="max-w-xl pl-4 lg:pl-20 z-10 mt-[90%] md:mt-[60%] lg:mt-0 space-y-8"
      >
        {/* Tag box with gradient border */}
        <div className="relative w-[95%] sm:w-48 h-10 rounded-full bg-gradient-to-r from-[#656565] to-[#e99b63] p-[2px] shadow-[0_0_15px_rgba(255,255,255,0.4)]">
          <div className="flex items-center justify-center gap-2 w-full h-full bg-black rounded-full text-sm font-semibold tracking-wider">
            <i className="bx bx-diamond text-orange-400"></i>
            Giới thiệu
          </div>
        </div>

        {/* Main heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-wider leading-tight">
          Mục đích của
          <br />
          NihonGo
        </h1>

        {/* Description */}
        <p className="text-base sm:text-lg tracking-wide text-gray-400 max-w-[28rem] leading-relaxed">
          Cùng nhau xây dựng, học tập, và phát triển tiếng Nhật với AI
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 pt-2">
          <a
            href="/sign-in"
            className="border border-[#2a2a2a] py-2 sm:py-3 px-4 sm:px-5 rounded-full sm:text-lg text-sm font-semibold tracking-wider transition-all duration-300 hover:bg-[#1a1a1a]"
          >
            Gửi đánh giá <i className="bx bx-link-external"></i>
          </a>

          <a
            href="/sign-in"
            className="border border-[#2a2a2a] py-2 sm:py-3 px-8 sm:px-10 rounded-full sm:text-lg text-sm font-semibold tracking-wider transition-all duration-300 bg-gray-300 text-black hover:bg-[#1a1a1a] hover:text-white"
          >
            Bắt đầu <i className="bx bx-link-external"></i>
          </a>
        </div>
      </div>
      {/* 3D */}
      <Spline
        data-aos="fade-zoom-in"
        data-aos-easing="ease-in-back"
        data-aos-offset="0"
        data-aos-delay="300"
        data-aos-duration="3000"
        className="absolute lg:top-0 top-[-20%] bottom-0 lg:left-[25%] sm:left-[-2%] h-full"
        scene="https://prod.spline.design/KlCvbWKml8evvinP/scene.splinecode"
      />
    </main>
  );
};

export default Hero;
