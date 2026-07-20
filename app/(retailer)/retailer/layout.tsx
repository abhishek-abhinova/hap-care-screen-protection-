"use client";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { LayoutDashboard, UserPlus, Scan, Upload, Shield, FileText, RefreshCw, BarChart3, IndianRupee } from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/retailer/dashboard", icon: LayoutDashboard },
  { label: "Register Customer", href: "/retailer/register-customer", icon: UserPlus },
  { label: "IMEI Scanner", href: "/retailer/imei-scanner", icon: Scan },
  { label: "Upload Device", href: "/retailer/upload-device", icon: Upload },
  { label: "Plans", href: "/retailer/plans", icon: Shield },
  { label: "Claims", href: "/retailer/claims", icon: FileText },
  { label: "Renewals", href: "/retailer/renewals", icon: RefreshCw },
  { label: "Commissions", href: "/retailer/commissions", icon: IndianRupee },
  { label: "Reports", href: "/retailer/reports", icon: BarChart3 },
];

export default function RetailerLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={navItems} role="Retailer" userName="Sharma Electronics">
      {children}
    </DashboardLayout>
  );
}
