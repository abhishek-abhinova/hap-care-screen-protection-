"use client";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { LayoutDashboard, Users, Shield, Building2, CreditCard, FileText, Settings, BarChart3, ScrollText, Bell, Globe } from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Plans", href: "/admin/plans", icon: Shield },
  { label: "Service Centers", href: "/admin/service-centers", icon: Building2 },
  { label: "Payments", href: "/admin/payments", icon: CreditCard },
  { label: "Reports", href: "/admin/reports", icon: BarChart3 },
  { label: "CMS", href: "/admin/cms", icon: Globe },
  { label: "Notifications", href: "/admin/notifications", icon: Bell },
  { label: "Audit Logs", href: "/admin/audit-logs", icon: ScrollText },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} role="Super Admin" userName="Admin">
      {children}
    </DashboardLayout>
  );
}
