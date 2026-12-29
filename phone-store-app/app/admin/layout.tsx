import DashboardLayout from "@/components/layout/DeshboardLayout";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayout role="Admin">{children}</DashboardLayout>;
}
