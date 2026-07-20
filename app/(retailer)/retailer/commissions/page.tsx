"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { IndianRupee, TrendingUp, Download } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const commissionData = [
  { month: "Aug", commission: 3600, sales: 12 },
  { month: "Sep", commission: 5400, sales: 18 },
  { month: "Oct", commission: 4500, sales: 15 },
  { month: "Nov", commission: 6600, sales: 22 },
  { month: "Dec", commission: 8400, sales: 28 },
  { month: "Jan", commission: 5700, sales: 19 },
];

const transactions = [
  { id: "COM-001", customer: "Amit Kumar", plan: "Premium", saleAmount: 1531, commission: 459, date: "Jan 15, 2024", status: "paid" },
  { id: "COM-002", customer: "Priya Patel", plan: "Gold", saleAmount: 943, commission: 283, date: "Jan 14, 2024", status: "paid" },
  { id: "COM-003", customer: "Ravi Singh", plan: "Silver", saleAmount: 589, commission: 177, date: "Jan 13, 2024", status: "pending" },
];

export default function CommissionsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Commissions</h1>
            <p className="text-white/50 text-sm mt-1">Track your earnings</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-white/60 hover:text-white text-sm transition-all">
            <Download className="w-4 h-4" /> Export
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total Earned" value={42600} prefix="₹" icon={IndianRupee} color="text-emerald-400" />
        <StatCard label="This Month" value={5700} prefix="₹" icon={TrendingUp} color="text-indigo-400" />
        <StatCard label="Pending Payout" value={919} prefix="₹" icon={IndianRupee} color="text-yellow-400" />
      </div>

      <GlassCard>
        <h2 className="text-white font-semibold mb-4">Monthly Commission</h2>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={commissionData}>
            <XAxis dataKey="month" stroke="#ffffff30" tick={{ fill: "#ffffff50", fontSize: 12 }} />
            <YAxis stroke="#ffffff30" tick={{ fill: "#ffffff50", fontSize: 12 }} />
            <Tooltip contentStyle={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff" }} />
            <Bar dataKey="commission" fill="#6366F1" radius={[4, 4, 0, 0]} name="Commission (₹)" />
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>

      <GlassCard>
        <h2 className="text-white font-semibold mb-4">Commission Transactions</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                {["ID", "Customer", "Plan", "Sale Amount", "Commission", "Date", "Status"].map((h) => (
                  <th key={h} className="text-left text-white/40 font-medium pb-3 pr-4 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {transactions.map((t) => (
                <tr key={t.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 pr-4 text-indigo-400 font-mono text-xs">{t.id}</td>
                  <td className="py-3 pr-4 text-white">{t.customer}</td>
                  <td className="py-3 pr-4 text-white/60">{t.plan}</td>
                  <td className="py-3 pr-4 text-white">₹{t.saleAmount.toLocaleString("en-IN")}</td>
                  <td className="py-3 pr-4 text-emerald-400 font-medium">₹{t.commission}</td>
                  <td className="py-3 pr-4 text-white/50">{t.date}</td>
                  <td className="py-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${t.status === "paid" ? "bg-emerald-500/20 text-emerald-400" : "bg-yellow-500/20 text-yellow-400"}`}>
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
