"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { Wrench, CheckCircle2, Clock, Package, TrendingUp } from "lucide-react";

const repairs = [
  { id: "REP-001", customer: "Amit Kumar", device: "Samsung S24 Ultra", issue: "Screen Damage", engineer: "Raj Patel", status: "in_repair", eta: "Today 5PM" },
  { id: "REP-002", customer: "Priya Patel", device: "iPhone 15 Pro", issue: "Display Crack", engineer: "Suresh Kumar", status: "quality_check", eta: "Today 3PM" },
  { id: "REP-003", customer: "Ravi Singh", device: "OnePlus 12", issue: "Touch Not Working", engineer: "Unassigned", status: "pending", eta: "Tomorrow" },
  { id: "REP-004", customer: "Neha Sharma", device: "Pixel 8", issue: "Screen Damage", engineer: "Raj Patel", status: "completed", eta: "Done" },
];

const statusConfig: Record<string, { label: string; color: string }> = {
  pending: { label: "Pending", color: "bg-yellow-500/20 text-yellow-400" },
  in_repair: { label: "In Repair", color: "bg-indigo-500/20 text-indigo-400" },
  quality_check: { label: "Quality Check", color: "bg-cyan-500/20 text-cyan-400" },
  completed: { label: "Completed", color: "bg-emerald-500/20 text-emerald-400" },
};

export default function ServiceCenterDashboard() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Service Center Dashboard</h1>
        <p className="text-white/50 text-sm mt-1">TechFix Center — Repair management</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active Repairs" value={5} icon={Wrench} color="text-indigo-400" />
        <StatCard label="Completed Today" value={3} icon={CheckCircle2} color="text-emerald-400" />
        <StatCard label="Pending Pickup" value={2} icon={Clock} color="text-yellow-400" />
        <StatCard label="Parts in Stock" value={48} icon={Package} color="text-cyan-400" />
      </div>

      <GlassCard>
        <h2 className="text-white font-semibold mb-4">Active Repairs</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                {["Repair ID", "Customer", "Device", "Issue", "Engineer", "Status", "ETA"].map((h) => (
                  <th key={h} className="text-left text-white/40 font-medium pb-3 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {repairs.map((r) => (
                <tr key={r.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 pr-4 text-indigo-400 font-mono">{r.id}</td>
                  <td className="py-3 pr-4 text-white">{r.customer}</td>
                  <td className="py-3 pr-4 text-white/70">{r.device}</td>
                  <td className="py-3 pr-4 text-white/70">{r.issue}</td>
                  <td className="py-3 pr-4 text-white/70">{r.engineer}</td>
                  <td className="py-3 pr-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${statusConfig[r.status].color}`}>
                      {statusConfig[r.status].label}
                    </span>
                  </td>
                  <td className="py-3 text-white/50">{r.eta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <h2 className="text-white font-semibold mb-4">Parts Inventory</h2>
          <div className="space-y-3">
            {[
              { part: "Samsung S24 Display", stock: 4, min: 2 },
              { part: "iPhone 15 Pro Screen", stock: 2, min: 3 },
              { part: "OnePlus 12 Display", stock: 6, min: 2 },
              { part: "Pixel 8 Screen", stock: 1, min: 2 },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                <div className="flex items-center gap-3">
                  <Package className="w-4 h-4 text-white/40" />
                  <span className="text-white/80 text-sm">{item.part}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-medium ${item.stock < item.min ? "text-red-400" : "text-emerald-400"}`}>
                    {item.stock} units
                  </span>
                  {item.stock < item.min && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/20 text-red-400">Low Stock</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h2 className="text-white font-semibold mb-4">Engineers</h2>
          <div className="space-y-3">
            {[
              { name: "Raj Patel", active: 2, completed: 8, rating: 4.8 },
              { name: "Suresh Kumar", active: 1, completed: 6, rating: 4.6 },
              { name: "Deepak Verma", active: 0, completed: 5, rating: 4.9 },
            ].map((eng, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 text-sm font-bold">
                    {eng.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white text-sm">{eng.name}</p>
                    <p className="text-white/40 text-xs">{eng.active} active · {eng.completed} done today</p>
                  </div>
                </div>
                <span className="text-yellow-400 text-sm">★ {eng.rating}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
