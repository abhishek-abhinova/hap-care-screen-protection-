"use client";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { LayoutDashboard, Wrench, Package, Users, Truck, BarChart3 } from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/service-center/dashboard", icon: LayoutDashboard },
  { label: "Repairs", href: "/service-center/repairs", icon: Wrench, badge: 5 },
  { label: "Inventory", href: "/service-center/inventory", icon: Package },
  { label: "Engineers", href: "/service-center/engineers", icon: Users },
  { label: "Pickup & Delivery", href: "/service-center/logistics", icon: Truck },
  { label: "Reports", href: "/service-center/reports", icon: BarChart3 },
];

export default function ServiceCenterLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} role="Service Center" userName="TechFix Center">
      {children}
    </DashboardLayout>
  );
}
