"use client";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { LayoutDashboard, Smartphone, FileText, CreditCard, Award, HeadphonesIcon, Settings, Gift } from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/customer/dashboard", icon: LayoutDashboard },
  { label: "My Devices", href: "/customer/devices", icon: Smartphone },
  { label: "Claims", href: "/customer/claims", icon: FileText, badge: 1 },
  { label: "Payments", href: "/customer/payments", icon: CreditCard },
  { label: "Warranty Card", href: "/customer/warranty", icon: Award },
  { label: "Support", href: "/customer/support", icon: HeadphonesIcon },
  { label: "Settings", href: "/customer/settings", icon: Settings },
];

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} role="Customer" userName="Rahul Sharma">
      {children}
    </DashboardLayout>
  );
}
