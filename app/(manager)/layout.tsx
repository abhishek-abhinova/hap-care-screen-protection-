"use client";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { LayoutDashboard, Smartphone, FileText, Users, Building2, BarChart3, Bell } from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/manager/dashboard", icon: LayoutDashboard },
  { label: "Pending Devices", href: "/manager/pending-devices", icon: Smartphone, badge: 8 },
  { label: "Pending Claims", href: "/manager/pending-claims", icon: FileText, badge: 3 },
  { label: "Retailers", href: "/manager/retailers", icon: Users },
  { label: "Service Centers", href: "/manager/service-centers", icon: Building2 },
  { label: "Reports", href: "/manager/reports", icon: BarChart3 },
  { label: "Notifications", href: "/manager/notifications", icon: Bell },
];

export default function ManagerLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} role="Manager" userName="Vikram Mehta">
      {children}
    </DashboardLayout>
  );
}
