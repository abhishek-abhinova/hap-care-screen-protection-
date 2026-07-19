"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { BarChart3, Download, TrendingUp, IndianRupee, Users, FileText } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const monthlyData = [
  { month: "Aug", revenue: 84000, claims: 12 },
  { month: "Sep", revenue: 126000, claims: 18 },
  { month: "Oct", revenue: 105000, claims: 15 },
  { month: "Nov", revenue: 154000, claims: 22 },
  { month: "Dec", revenue: 196000, claims: 28 },
  { month: "Jan", revenue: 133000, claims: 19 },
];

export default function ManagerReportsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Reports</h1>
            <p className="text-white/50 text-sm mt-1">Performance analytics for your region</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-white/60 hover:text-white text-sm transition-all">
            <Download className="w-4 h-4" /> Export
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Monthly Revenue" value={133000} prefix="₹" icon={IndianRupee} color="text-emerald-400" />
        <StatCard label="Active Retailers" value={24} icon={Users} color="text-indigo-400" />
        <StatCard label="Claims This Month" value={19} icon={FileText} color="text-yellow-400" />
      </div>

      <GlassCard>
        <h2 className="text-white font-semibold mb-4">Monthly Revenue Trend</h2>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={monthlyData}>
            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" stroke="#ffffff30" tick={{ fill: "#ffffff50", fontSize: 12 }} />
            <YAxis stroke="#ffffff30" tick={{ fill: "#ffffff50", fontSize: 12 }} />
            <Tooltip contentStyle={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff" }} />
            <Area type="monotone" dataKey="revenue" stroke="#6366F1" fill="url(#grad)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </GlassCard>

      <GlassCard>
        <h2 className="text-white font-semibold mb-4">Monthly Claims</h2>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={monthlyData}>
            <XAxis dataKey="month" stroke="#ffffff30" tick={{ fill: "#ffffff50", fontSize: 12 }} />
            <YAxis stroke="#ffffff30" tick={{ fill: "#ffffff50", fontSize: 12 }} />
            <Tooltip contentStyle={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff" }} />
            <Bar dataKey="claims" fill="#22D3EE" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>
    </div>
  );
}
