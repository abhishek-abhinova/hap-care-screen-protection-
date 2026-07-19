"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { IndianRupee, Smartphone, FileText, Users, Building2, TrendingUp, Shield, UserCheck } from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from "recharts";

const revenueData = [
  { month: "Aug", revenue: 280000, claims: 45 },
  { month: "Sep", revenue: 320000, claims: 52 },
  { month: "Oct", revenue: 290000, claims: 38 },
  { month: "Nov", revenue: 410000, claims: 61 },
  { month: "Dec", revenue: 520000, claims: 78 },
  { month: "Jan", revenue: 480000, claims: 55 },
];

const brandData = [
  { name: "Samsung", value: 38 },
  { name: "Apple", value: 28 },
  { name: "OnePlus", value: 15 },
  { name: "Xiaomi", value: 12 },
  { name: "Others", value: 7 },
];

const COLORS = ["#6366F1", "#22D3EE", "#10B981", "#F59E0B", "#EF4444"];

const topRetailers = [
  { name: "Sharma Electronics", city: "Delhi", sales: 142, revenue: "₹4.2L" },
  { name: "Mobile World", city: "Mumbai", sales: 128, revenue: "₹3.8L" },
  { name: "Tech Hub", city: "Bangalore", sales: 115, revenue: "₹3.4L" },
  { name: "Phone Palace", city: "Hyderabad", sales: 98, revenue: "₹2.9L" },
];

const auditLogs = [
  { action: "Plan Activated", user: "Retailer: Sharma Electronics", time: "2 min ago", type: "success" },
  { action: "Claim Approved", user: "Manager: Vikram Mehta", time: "15 min ago", type: "success" },
  { action: "Device Rejected", user: "Manager: Priya Nair", time: "32 min ago", type: "warning" },
  { action: "New Retailer Added", user: "Admin", time: "1 hour ago", type: "info" },
  { action: "Failed Login Attempt", user: "Unknown IP: 192.168.1.1", time: "2 hours ago", type: "error" },
];

const logColors = { success: "text-emerald-400", warning: "text-yellow-400", info: "text-indigo-400", error: "text-red-400" };

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
        <p className="text-white/50 text-sm mt-1">Enterprise analytics overview</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Revenue" value={2840000} prefix="₹" icon={IndianRupee} color="text-emerald-400" />
        <StatCard label="Active Devices" value={50284} icon={Smartphone} color="text-indigo-400" />
        <StatCard label="Total Claims" value={12450} icon={FileText} color="text-yellow-400" />
        <StatCard label="Total Customers" value={45120} icon={Users} color="text-cyan-400" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Managers" value={18} icon={UserCheck} color="text-purple-400" />
        <StatCard label="Retailers" value={2540} icon={Shield} color="text-pink-400" />
        <StatCard label="Service Centers" value={142} icon={Building2} color="text-orange-400" />
        <StatCard label="Cities Covered" value={156} icon={TrendingUp} color="text-teal-400" />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2">
          <h2 className="text-white font-semibold mb-4">Monthly Revenue & Claims</h2>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" stroke="#ffffff30" tick={{ fill: "#ffffff50", fontSize: 12 }} />
              <YAxis stroke="#ffffff30" tick={{ fill: "#ffffff50", fontSize: 12 }} />
              <Tooltip contentStyle={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff" }} />
              <Area type="monotone" dataKey="revenue" stroke="#6366F1" fill="url(#revGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard>
          <h2 className="text-white font-semibold mb-4">Device Brands</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={brandData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {brandData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff" }} />
              <Legend formatter={(v) => <span style={{ color: "#ffffff80", fontSize: 12 }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Retailers */}
        <GlassCard>
          <h2 className="text-white font-semibold mb-4">Top Retailers</h2>
          <div className="space-y-3">
            {topRetailers.map((r, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-white/30 text-sm w-5">{i + 1}</span>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-white text-sm">{r.name}</span>
                    <span className="text-emerald-400 text-sm font-medium">{r.revenue}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-400 rounded-full" style={{ width: `${(r.sales / 142) * 100}%` }} />
                    </div>
                    <span className="text-white/40 text-xs">{r.sales} sales</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Audit Logs */}
        <GlassCard>
          <h2 className="text-white font-semibold mb-4">Recent Audit Logs</h2>
          <div className="space-y-3">
            {auditLogs.map((log, i) => (
              <div key={i} className="flex items-start gap-3 py-2 border-b border-white/5 last:border-0">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${log.type === "success" ? "bg-emerald-400" : log.type === "warning" ? "bg-yellow-400" : log.type === "error" ? "bg-red-400" : "bg-indigo-400"}`} />
                <div className="flex-1">
                  <p className={`text-sm font-medium ${logColors[log.type as keyof typeof logColors]}`}>{log.action}</p>
                  <p className="text-white/40 text-xs">{log.user}</p>
                </div>
                <span className="text-white/30 text-xs flex-shrink-0">{log.time}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
