"use client";
import { motion } from "framer-motion";
import { Shield, Smartphone, FileText, CreditCard, Star, Bell, ChevronRight, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { StatusTimeline } from "@/components/ui/status-timeline";
import Link from "next/link";

const claimTimeline = [
  { label: "Claim Submitted", timestamp: "Jan 15, 2:30 PM", status: "completed" as const },
  { label: "Verification", timestamp: "Jan 15, 4:00 PM", status: "completed" as const },
  { label: "Approved", timestamp: "Jan 16, 10:00 AM", status: "completed" as const },
  { label: "Pickup Scheduled", timestamp: "Jan 17, 9:00 AM", status: "active" as const, note: "Pickup agent will arrive between 9AM-12PM" },
  { label: "In Repair", status: "pending" as const },
  { label: "Quality Check", status: "pending" as const },
  { label: "Delivered", status: "pending" as const },
];

export default function CustomerDashboard() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Welcome back, Rahul 👋</h1>
        <p className="text-white/50 text-sm mt-1">Your device is protected. Here's your overview.</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active Plans" value={1} icon={Shield} color="text-indigo-400" />
        <StatCard label="Registered Devices" value={2} icon={Smartphone} color="text-cyan-400" />
        <StatCard label="Total Claims" value={3} icon={FileText} color="text-purple-400" />
        <StatCard label="Loyalty Points" value={450} icon={Star} color="text-yellow-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Device */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-white font-semibold">My Devices</h2>
          {[
            { model: "Samsung Galaxy S24 Ultra", imei: "352***7890123", plan: "Premium", validity: "9 months", status: "active" },
            { model: "iPhone 15 Pro", imei: "353***1234567", plan: "Gold", validity: "Expired", status: "expired" },
          ].map((device, i) => (
            <GlassCard key={i} hover>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                    <Smartphone className="w-6 h-6 text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium">{device.model}</p>
                    <p className="text-white/40 text-xs font-mono mt-0.5">{device.imei}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${device.status === "active" ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}>
                        {device.status === "active" ? "Active" : "Expired"}
                      </span>
                      <span className="text-white/40 text-xs">{device.plan} Plan</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white/40 text-xs">{device.validity}</p>
                  {device.status === "active" ? (
                    <Link href="/customer/claims" className="mt-2 block text-xs px-3 py-1.5 rounded-lg bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30 transition-all">
                      Raise Claim
                    </Link>
                  ) : (
                    <Link href="/plans" className="mt-2 block text-xs px-3 py-1.5 rounded-lg bg-white/5 text-white/60 hover:bg-white/10 transition-all">
                      Renew
                    </Link>
                  )}
                </div>
              </div>
              {device.status === "active" && (
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-white/40 mb-1">
                    <span>Plan validity</span><span>{device.validity} remaining</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-400 rounded-full" style={{ width: "75%" }} />
                  </div>
                </div>
              )}
            </GlassCard>
          ))}
        </div>

        {/* Active Claim */}
        <div>
          <h2 className="text-white font-semibold mb-4">Active Claim</h2>
          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-white font-medium text-sm">Claim #HC-2024-001</p>
                <p className="text-white/40 text-xs">Screen Damage</p>
              </div>
              <span className="text-xs px-2 py-1 rounded-full bg-indigo-500/20 text-indigo-400">In Progress</span>
            </div>
            <StatusTimeline steps={claimTimeline} />
          </GlassCard>
        </div>
      </div>

      {/* Recent Payments */}
      <GlassCard>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-semibold">Recent Payments</h2>
          <Link href="/customer/payments" className="text-indigo-400 text-sm hover:text-indigo-300 flex items-center gap-1">
            View all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="space-y-3">
          {[
            { desc: "Premium Plan Purchase", amount: "₹1,531", date: "Jan 15, 2024", status: "success" },
            { desc: "Claim Deductible", amount: "₹99", date: "Jan 16, 2024", status: "success" },
            { desc: "Gold Plan Renewal", amount: "₹943", date: "Dec 10, 2023", status: "success" },
          ].map((p, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                  <CreditCard className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <p className="text-white text-sm">{p.desc}</p>
                  <p className="text-white/40 text-xs">{p.date}</p>
                </div>
              </div>
              <span className="text-emerald-400 font-medium text-sm">{p.amount}</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
