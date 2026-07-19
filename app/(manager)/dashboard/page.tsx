"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { Smartphone, FileText, Users, CheckCircle2, XCircle, Clock, ChevronRight } from "lucide-react";
import Link from "next/link";

const pendingDevices = [
  { customer: "Amit Kumar", device: "Samsung S24 Ultra", imei: "352***1234", submitted: "2 hours ago", risk: 85 },
  { customer: "Priya Patel", device: "iPhone 15 Pro", imei: "353***5678", submitted: "4 hours ago", risk: 72 },
  { customer: "Ravi Singh", device: "OnePlus 12", imei: "867***9012", submitted: "6 hours ago", risk: 45 },
];

const pendingClaims = [
  { id: "HC-2024-012", customer: "Sneha Reddy", device: "Pixel 8", type: "Screen Damage", submitted: "1 hour ago" },
  { id: "HC-2024-011", customer: "Karan Mehta", device: "Samsung S23", type: "Display Crack", submitted: "3 hours ago" },
];

export default function ManagerDashboard() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Manager Dashboard</h1>
        <p className="text-white/50 text-sm mt-1">Review and approve devices and claims</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Pending Devices" value={8} icon={Smartphone} color="text-yellow-400" />
        <StatCard label="Pending Claims" value={3} icon={FileText} color="text-red-400" />
        <StatCard label="Approved Today" value={12} icon={CheckCircle2} color="text-emerald-400" />
        <StatCard label="Active Retailers" value={24} icon={Users} color="text-indigo-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Devices */}
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">Pending Device Verification</h2>
            <Link href="/manager/pending-devices" className="text-indigo-400 text-sm flex items-center gap-1">
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {pendingDevices.map((d, i) => (
              <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-white font-medium text-sm">{d.customer}</p>
                    <p className="text-white/50 text-xs">{d.device} • {d.imei}</p>
                    <p className="text-white/30 text-xs">{d.submitted}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs font-bold ${d.risk >= 80 ? "text-emerald-400" : d.risk >= 50 ? "text-yellow-400" : "text-red-400"}`}>
                      Risk: {d.risk}/100
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs hover:bg-emerald-500/30 transition-all">
                    <CheckCircle2 className="w-3 h-3" /> Approve
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-red-500/20 text-red-400 text-xs hover:bg-red-500/30 transition-all">
                    <XCircle className="w-3 h-3" /> Reject
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg bg-white/5 text-white/50 text-xs hover:bg-white/10 transition-all">
                    <Clock className="w-3 h-3" /> More Docs
                  </button>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Pending Claims */}
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">Pending Claims</h2>
            <Link href="/manager/pending-claims" className="text-indigo-400 text-sm flex items-center gap-1">
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {pendingClaims.map((c, i) => (
              <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-white font-medium text-sm">{c.id}</p>
                    <p className="text-white/50 text-xs">{c.customer} • {c.device}</p>
                    <p className="text-white/30 text-xs">{c.type} • {c.submitted}</p>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-400">Pending</span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs hover:bg-emerald-500/30 transition-all">
                    Approve & Assign
                  </button>
                  <button className="flex-1 py-1.5 rounded-lg bg-red-500/20 text-red-400 text-xs hover:bg-red-500/30 transition-all">
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
