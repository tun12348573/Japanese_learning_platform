"use client";
import { SelectedChapterIndexContext } from "@/context/SelectedChapterIndex";
import { UserDetailContext } from "@/context/UserDetailContext";
import { useUser } from "@clerk/nextjs";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

function Provider({ children }) {
  const { user, isSignedIn, isLoaded } = useUser(); // ✅ lấy thêm isLoaded
  const router = useRouter();
  const [userDetail, setUserDetail] = useState(null);
  const [selectedChapterIndex, setSelectedChapterIndex] = useState(0);

  // ✅ Khi Clerk đã load xong và có user -> tạo user + chuyển trang ngay
  useEffect(() => {
    if (isLoaded && user) {
      CreateNewUser();
      router.push("/workspace"); // Chuyển ngay sau khi user có sẵn
    }
  }, [isLoaded, user, router]);

  const CreateNewUser = async () => {
    try {
      const result = await axios.post("/api/user", {
        email: user?.primaryEmailAddress?.emailAddress,
        name: user?.fullName,
      });
      console.log("User created:", result.data);
      setUserDetail(result.data);
    } catch (error) {
      console.error("Error creating user:", error);
    }
  };

  // ✅ Khi Clerk chưa load xong thì tạm ẩn UI (tránh nhấp nháy)
  if (!isLoaded) return null;

  return (
    <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
      <SelectedChapterIndexContext.Provider
        value={{ selectedChapterIndex, setSelectedChapterIndex }}
      >
        <div>{children}</div>
      </SelectedChapterIndexContext.Provider>
    </UserDetailContext.Provider>
  );
}

export default Provider;
