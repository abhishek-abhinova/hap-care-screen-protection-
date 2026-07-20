"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { IndianRupee, Users, FileText, Download, TrendingUp } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";

const monthlyData = [
  { month: "Aug", revenue: 280000, claims: 45, devices: 320 },
  { month: "Sep", revenue: 320000, claims: 52, devices: 410 },
  { month: "Oct", revenue: 290000, claims: 38, devices: 380 },
  { month: "Nov", revenue: 410000, claims: 61, devices: 520 },
  { month: "Dec", revenue: 520000, claims: 78, devices: 680 },
  { month: "Jan", revenue: 480000, claims: 55, devices: 610 },
];

const planData = [
  { name: "Silver", value: 1240 },
  { name: "Gold", value: 2180 },
  { name: "Premium", value: 1850 },
  { name: "Enterprise", value: 620 },
];

const COLORS = ["#6366F1", "#22D3EE", "#10B981", "#F59E0B"];

export default function AdminReportsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Reports</h1>
            <p className="text-white/50 text-sm mt-1">Platform-wide analytics</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-white/60 hover:text-white text-sm transition-all">
            <Download className="w-4 h-4" /> Export
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard label="Total Revenue" value={2840000} prefix="₹" icon={IndianRupee} color="text-emerald-400" />
        <StatCard label="Total Customers" value={45120} icon={Users} color="text-indigo-400" />
        <StatCard label="Total Claims" value={12450} icon={FileText} color="text-yellow-400" />
        <StatCard label="Plans Sold" value={5890} icon={TrendingUp} color="text-cyan-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2">
          <h2 className="text-white font-semibold mb-4">Monthly Revenue</h2>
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
          <h2 className="text-white font-semibold mb-4">Plans Distribution</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={planData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {planData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff" }} />
              <Legend formatter={(v) => <span style={{ color: "#ffffff80", fontSize: 12 }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      <GlassCard>
        <h2 className="text-white font-semibold mb-4">Monthly Claims & Devices</h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={monthlyData}>
            <XAxis dataKey="month" stroke="#ffffff30" tick={{ fill: "#ffffff50", fontSize: 12 }} />
            <YAxis stroke="#ffffff30" tick={{ fill: "#ffffff50", fontSize: 12 }} />
            <Tooltip contentStyle={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff" }} />
            <Bar dataKey="devices" fill="#6366F1" radius={[4, 4, 0, 0]} name="Devices" />
            <Bar dataKey="claims" fill="#22D3EE" radius={[4, 4, 0, 0]} name="Claims" />
            <Legend formatter={(v) => <span style={{ color: "#ffffff80", fontSize: 12 }}>{v}</span>} />
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>
    </div>
  );
}
