import React from "react";
import WelcomeBanner from "../_components/WelcomeBanner";
import EnrollCourseList from "../_components/EnrollCourseList";

function MyLearning() {
  return (
    <div>
      <WelcomeBanner />
      <h2 className="font-bold text-2xl mt-5">Khóa học của tôi</h2>
      <EnrollCourseList />
    </div>
  );
}

export default MyLearning;
