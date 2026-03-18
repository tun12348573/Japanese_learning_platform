"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserButton } from "@clerk/nextjs";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

function AppHeader({ hideSidebar = false }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  // Khi nhấn Enter hoặc icon search
  const handleSearch = () => {
    if (!query.trim()) return;
    // encodeURIComponent để hỗ trợ tiếng Nhật / tiếng Việt
    router.push(`/dictionary?word=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="p-4 flex justify-between items-center shadow-sm bg-white sticky top-0 z-50">
      <div className="flex items-center gap-3">
        {!hideSidebar && <SidebarTrigger />}
        <h1
          onClick={() => router.push("/workspace/#")}
          className="font-bold text-lg text-indigo-600 cursor-pointer hover:text-indigo-800 transition"
        >
          NihonGo
        </h1>
      </div>

      {/* 🔍 Thanh tìm kiếm */}
      <div className="flex items-center gap-2 w-[300px] md:w-[400px]">
        <Input
          placeholder="Tìm từ tiếng Nhật hoặc tiếng Việt..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <Search
          className="cursor-pointer text-gray-600 hover:text-indigo-600"
          onClick={handleSearch}
        />
      </div>

      <UserButton />
    </div>
  );
}

export default AppHeader;
