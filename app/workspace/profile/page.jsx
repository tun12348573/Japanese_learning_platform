import { UserProfile } from "@clerk/nextjs";
import React from "react";

function Profile() {
  return (
    <div>
      <h2 className="font-bold text-3xl mb-7">Chỉnh sửa thông tin cá nhân</h2>
      <UserProfile routing="hash" />
    </div>
  );
}

export default Profile;
