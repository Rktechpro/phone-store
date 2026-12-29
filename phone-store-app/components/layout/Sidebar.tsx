"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  DashboardOutlined,
  UserOutlined,
  LogoutOutlined,
  PlusOutlined,
  TeamOutlined,
  SettingOutlined,
  ShoppingOutlined,
  ShoppingCartOutlined,
  ShopOutlined,
  AppstoreOutlined,
  BarChartOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import { useAuthStore } from "../store/auth.store";

interface SidebarProps {
  role: "Admin" | "Vandor";
  open?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ role, open = false, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const logout = useAuthStore((state) => state.logout);

  const adminMenu = [
    {
      label: "Dashboard",
      href: "/admin/dashboard",
      icon: <DashboardOutlined />,
    },
    {
      label: "Users",
      href: "/admin/users",
      icon: <TeamOutlined />,
    },
    {
      label: "Vendors",
      href: "/admin/vendors",
      icon: <ShopOutlined />,
    },
    {
      label: "Products",
      href: "/admin/products",
      icon: <AppstoreOutlined />,
    },
    {
      label: "Orders",
      href: "/admin/orders",
      icon: <ShoppingCartOutlined />,
    },
    {
      label: "Reports",
      href: "/admin/reports",
      icon: <BarChartOutlined />,
    },
    {
      label: "Settings",
      href: "/admin/settings",
      icon: <SettingOutlined />,
    },
  ];

  const vandorMenu = [
    {
      label: "Dashboard",
      href: "/vandor/dashboard",
      icon: <DashboardOutlined />,
    },
    {
      label: "My Products",
      href: "/vandor/products",
      icon: <AppstoreOutlined />,
    },
    {
      label: "Add Product",
      href: "/vandor/add-product",
      icon: <PlusOutlined />,
    },
    {
      label: "Orders",
      href: "/vandor/orders",
      icon: <ShoppingOutlined />,
    },
    {
      label: "Sales",
      href: "/vandor/sales",
      icon: <BarChartOutlined />,
    },
    {
      label: "My Profile",
      href: "/vandor/profile",
      icon: <UserOutlined />,
    },
  ];

  const menu = role === "Admin" ? adminMenu : vandorMenu;

  const handleLogout = async () => {
    await logout();
    onClose?.();
    router.replace("/auth");
  };

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-slate-100 px-6">
          <Link
            href={role === "Admin" ? "/admin/dashboard" : "/vandor/dashboard"}
            className="flex items-center gap-3"
            onClick={onClose}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600 text-lg font-bold text-white">
              P
            </div>

            <span className="text-xl font-bold text-slate-900">
              Phone<span className="text-red-600">Store.</span>
            </span>
          </Link>

          <button onClick={onClose} className="text-slate-500 lg:hidden">
            <CloseOutlined />
          </button>
        </div>

        {/* Role */}
        <div className="px-4 pt-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            {role === "Admin" ? "Admin Panel" : "Vendor Panel"}
          </p>

          <nav className="space-y-1">
            {menu.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-red-50 text-red-600"
                      : "text-slate-600 hover:bg-slate-50 hover:text-red-600"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-slate-100 p-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-500 transition hover:bg-red-50"
          >
            <LogoutOutlined />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
