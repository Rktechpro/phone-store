"use client";

import {
  BellOutlined,
  DownOutlined,
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  MenuOutlined,
} from "@ant-design/icons";

import { Avatar } from "antd";
import type { MenuProps } from "antd";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../store/auth.store";

import dynamic from "next/dynamic";

const Badge = dynamic(() => import("antd").then((mod) => mod.Badge), {
  ssr: false,
});

const Dropdown = dynamic(() => import("antd").then((mod) => mod.Dropdown), {
  ssr: false,
});

interface HeaderProps {
  role: "Admin" | "Vandor";
  onMenuClick?: () => void;
}

export const Header = ({ role, onMenuClick }: HeaderProps) => {
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = async () => {
    await logout();
    router.replace("/auth");
  };

  const menuItems: MenuProps["items"] = [
    {
      key: "profile",
      icon: <UserOutlined />,
      label: "My Profile",
    },
    {
      key: "settings",
      icon: <SettingOutlined />,
      label: "Settings",
    },
    {
      type: "divider",
    },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Logout",
      danger: true,
    },
  ];

  const handleMenuClick: MenuProps["onClick"] = async ({ key }) => {
    if (key === "profile") {
      router.push(role === "Vandor" ? "/vandor/profile" : "/admin/profile");
    }

    if (key === "settings") {
      router.push(role === "Vandor" ? "/vandor/settings" : "/admin/settings");
    }

    if (key === "logout") {
      await handleLogout();
    }
  };

  return (
    <header className="sticky top-0 z-30 h-20 border-b border-slate-200 bg-white">
      <div className="flex h-full items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left Section */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-lg text-slate-600 hover:bg-slate-100 lg:hidden"
          >
            <MenuOutlined />
          </button>

          <div>
            <p className="text-sm text-slate-500">Welcome back 👋</p>

            <h2 className="text-base font-semibold text-slate-900 sm:text-lg">
              {role === "Admin"
                ? "Manage your PhoneStore"
                : "Manage your products and orders"}
            </h2>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3 sm:gap-5">
          <Badge count={3} size="small" offset={[-2, 5]}>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-lg text-slate-600 transition hover:bg-slate-100"
            >
              <BellOutlined />
            </button>
          </Badge>

          <div className="hidden h-8 w-px bg-slate-200 sm:block" />

          <Dropdown
            menu={{
              items: menuItems,
              onClick: handleMenuClick,
            }}
            placement="bottomRight"
            trigger={["click"]}
          >
            <button
              type="button"
              className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-50 sm:gap-3"
            >
              <Avatar
                size={42}
                icon={<UserOutlined />}
                className="bg-red-100! text-red-600!"
              />

              <div className="hidden text-left sm:block">
                <p className="text-sm font-semibold text-slate-900">
                  {user?.fullname || "User"}
                </p>

                <p className="text-xs text-slate-500">
                  {role === "Admin" ? "Administrator" : "Vendor"}
                </p>
              </div>

              <DownOutlined className="hidden text-xs text-slate-400 sm:block" />
            </button>
          </Dropdown>
        </div>
      </div>
    </header>
  );
};
