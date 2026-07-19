"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { IndianRupee, Users, Scan, UserPlus, Upload, Shield, FileText, RefreshCw, TrendingUp, CheckCircle2, Clock, XCircle } from "lucide-react";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const chartData = [
  { month: "Aug", sales: 12, commission: 3600 },
  { month: "Sep", sales: 18, commission: 5400 },
  { month: "Oct", sales: 15, commission: 4500 },
  { month: "Nov", sales: 22, commission: 6600 },
  { month: "Dec", sales: 28, commission: 8400 },
  { month: "Jan", sales: 19, commission: 5700 },
];

const recentRegistrations = [
  { name: "Amit Kumar", device: "Samsung S24", plan: "Premium", status: "active", date: "Today" },
  { name: "Priya Patel", device: "iPhone 15", plan: "Gold", status: "pending", date: "Today" },
  { name: "Ravi Singh", device: "OnePlus 12", plan: "Silver", status: "active", date: "Yesterday" },
  { name: "Neha Sharma", device: "Pixel 8", plan: "Premium", status: "rejected", date: "Yesterday" },
];

const quickActions = [
  { label: "Register Customer", href: "/retailer/register-customer", icon: UserPlus, color: "bg-indigo-500/20 text-indigo-400" },
  { label: "Scan IMEI", href: "/retailer/imei-scanner", icon: Scan, color: "bg-cyan-500/20 text-cyan-400" },
  { label: "Upload Device", href: "/retailer/upload-device", icon: Upload, color: "bg-purple-500/20 text-purple-400" },
  { label: "Activate Plan", href: "/retailer/plans", icon: Shield, color: "bg-emerald-500/20 text-emerald-400" },
  { label: "Raise Claim", href: "/retailer/claims", icon: FileText, color: "bg-yellow-500/20 text-yellow-400" },
  { label: "Renewal", href: "/retailer/renewals", icon: RefreshCw, color: "bg-red-500/20 text-red-400" },
];

const statusIcon = { active: <CheckCircle2 className="w-4 h-4 text-emerald-400" />, pending: <Clock className="w-4 h-4 text-yellow-400" />, rejected: <XCircle className="w-4 h-4 text-red-400" /> };
const statusColor = { active: "text-emerald-400", pending: "text-yellow-400", rejected: "text-red-400" };

export default function RetailerDashboard() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Retailer Dashboard</h1>
        <p className="text-white/50 text-sm mt-1">Sharma Electronics — Today's overview</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Today's Sales" value={7} icon={TrendingUp} color="text-indigo-400" />
        <StatCard label="Monthly Revenue" value={142000} prefix="₹" icon={IndianRupee} color="text-emerald-400" />
        <StatCard label="Commission Earned" value={42600} prefix="₹" icon={IndianRupee} color="text-yellow-400" />
        <StatCard label="Total Customers" value={284} icon={Users} color="text-cyan-400" />
      </div>

      {/* Quick Actions */}
      <GlassCard>
        <h2 className="text-white font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {quickActions.map((action) => (
            <Link key={action.href} href={action.href}>
              <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all cursor-pointer">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${action.color}`}>
                  <action.icon className="w-5 h-5" />
                </div>
                <span className="text-white/70 text-xs text-center">{action.label}</span>
              </motion.div>
            </Link>
          ))}
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Commission Chart */}
        <GlassCard>
          <h2 className="text-white font-semibold mb-4">Monthly Commission</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <XAxis dataKey="month" stroke="#ffffff30" tick={{ fill: "#ffffff50", fontSize: 12 }} />
              <YAxis stroke="#ffffff30" tick={{ fill: "#ffffff50", fontSize: 12 }} />
              <Tooltip contentStyle={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff" }} />
              <Bar dataKey="commission" fill="#6366F1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Recent Registrations */}
        <GlassCard>
          <h2 className="text-white font-semibold mb-4">Recent Registrations</h2>
          <div className="space-y-3">
            {recentRegistrations.map((r, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 text-sm font-bold">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{r.name}</p>
                    <p className="text-white/40 text-xs">{r.device} • {r.plan}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 justify-end">
                    {statusIcon[r.status as keyof typeof statusIcon]}
                    <span className={`text-xs ${statusColor[r.status as keyof typeof statusColor]}`}>{r.status}</span>
                  </div>
                  <p className="text-white/30 text-xs">{r.date}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
