"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { UserProfile } from "@clerk/nextjs";
import {
  Book,
  Compass,
  LayoutDashboard,
  UserRoundIcon,
  WalletCards,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AddNewCourseDialog from "./AddNewCourseDialog";

// Danh sách các mục trong sidebar (đã dịch sang tiếng Việt)
const SidebarOption = [
  {
    title: "Tổng quan",
    icon: LayoutDashboard,
    path: "/workspace/#",
  },
  {
    title: "Khóa học của tôi",
    icon: Book,
    path: "/workspace/my-learning",
  },
  {
    title: "Khám phá khóa học",
    icon: Compass,
    path: "/workspace/explore",
  },
  {
    title: "Thanh toán & Gói học",
    icon: WalletCards,
    path: "/workspace/billing",
  },
  {
    title: "Hồ sơ cá nhân",
    icon: UserRoundIcon,
    path: "/workspace/profile",
  },
];

function AppSidebar() {
  const path = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Image src={"/logo.svg"} alt="Logo" width={220} height={0} />
      </SidebarHeader>

      <SidebarContent>
        {/* Nút tạo khóa học mới */}
        <SidebarGroup>
          <AddNewCourseDialog>
            <Button>+ Tạo khóa học mới</Button>
          </AddNewCourseDialog>
        </SidebarGroup>

        {/* Danh sách menu */}
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {SidebarOption.map((item, index) => (
                <SidebarMenuItem key={index}>
                  <SidebarMenuButton asChild className="p-5">
                    <Link
                      href={item.path}
                      className={`text-[17px] flex items-center gap-3 ${
                        path.includes(item.path) && "text-primary bg-blue-100"
                      }`}
                    >
                      <item.icon className="h-7 w-7" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter />
    </Sidebar>
  );
}

export default AppSidebar;
