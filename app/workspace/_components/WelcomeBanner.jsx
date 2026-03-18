import React from "react";

const WelcomeBanner = () => {
  return (
    <div className="p-5 bg-gradient-to-br from-blue-600 via-indigo-600 to-pink-500 rounded-2xl">
      <h2 className="font-bold text-2xl text-white">
        Chào mừng đến với NihonGo!
      </h2>
      <p className="text-white">
        Học tập, sáng tạo và khám phá những nội dung tiếng Nhật yêu thích của
        bạn!
      </p>
    </div>
  );
};

export default WelcomeBanner;
