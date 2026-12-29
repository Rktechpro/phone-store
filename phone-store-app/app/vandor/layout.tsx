import DashboardLayout from "@/components/layout/DeshboardLayout";

export default function VandorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayout role="Vandor">{children}</DashboardLayout>;
}
