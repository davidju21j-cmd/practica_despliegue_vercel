import { DashboardGuard } from "@/components/dashboard/DashboardGuard";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";

export default function EmpleadoLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardGuard allowedRoles={["EMPLOYEE", "ADMIN"]}>
      <div className="min-h-screen bg-neutral-50 lg:pl-64">
        <DashboardSidebar variant="employee" />
        <div className="p-6 pt-20 lg:pt-6">{children}</div>
      </div>
    </DashboardGuard>
  );
}
