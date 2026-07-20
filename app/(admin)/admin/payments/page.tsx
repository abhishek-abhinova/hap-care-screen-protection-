"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { CreditCard, TrendingUp, Download, Filter, IndianRupee } from "lucide-react";

const payments = [
  { id: "PAY-001", customer: "Rahul Sharma", plan: "Premium", amount: 1531, gst: 234, total: 1531, method: "UPI", status: "success", date: "Jan 15, 2024" },
  { id: "PAY-002", customer: "Priya Patel", plan: "Gold", amount: 943, gst: 144, total: 943, method: "Card", status: "success", date: "Jan 14, 2024" },
  { id: "PAY-003", customer: "Amit Kumar", plan: "Silver", amount: 589, gst: 90, total: 589, method: "Net Banking", status: "success", date: "Jan 13, 2024" },
  { id: "PAY-004", customer: "Neha Sharma", plan: "Enterprise", amount: 2359, gst: 360, total: 2359, method: "UPI", status: "refunded", date: "Jan 12, 2024" },
  { id: "PAY-005", customer: "Ravi Singh", plan: "Premium", amount: 1531, gst: 234, total: 1531, method: "Wallet", status: "success", date: "Jan 11, 2024" },
];

const statusColor: Record<string, string> = {
  success: "bg-emerald-500/20 text-emerald-400",
  refunded: "bg-yellow-500/20 text-yellow-400",
  failed: "bg-red-500/20 text-red-400",
  pending: "bg-white/10 text-white/40",
};

export default function AdminPaymentsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Payments</h1>
            <p className="text-white/50 text-sm mt-1">All platform transactions</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-white/60 hover:text-white text-sm transition-all">
            <Download className="w-4 h-4" /> Export
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard label="Total Revenue" value={2840000} prefix="₹" icon={IndianRupee} color="text-emerald-400" />
        <StatCard label="Transactions" value={12450} icon={CreditCard} color="text-indigo-400" />
        <StatCard label="Today's Revenue" value={48000} prefix="₹" icon={TrendingUp} color="text-cyan-400" />
        <StatCard label="Refunds" value={24000} prefix="₹" icon={CreditCard} color="text-yellow-400" />
      </div>

      <GlassCard>
        <div className="flex items-center gap-3 mb-4">
          <h2 className="text-white font-semibold flex-1">Transaction History</h2>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg glass text-white/50 text-sm hover:text-white transition-all">
            <Filter className="w-4 h-4" /> Filter
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                {["ID", "Customer", "Plan", "Amount", "GST", "Method", "Status", "Date", "Invoice"].map((h) => (
                  <th key={h} className="text-left text-white/40 font-medium pb-3 pr-4 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {payments.map((p) => (
                <tr key={p.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 pr-4 text-indigo-400 font-mono text-xs">{p.id}</td>
                  <td className="py-3 pr-4 text-white">{p.customer}</td>
                  <td className="py-3 pr-4 text-white/60">{p.plan}</td>
                  <td className="py-3 pr-4 text-white font-medium">₹{p.amount.toLocaleString("en-IN")}</td>
                  <td className="py-3 pr-4 text-white/50">₹{p.gst}</td>
                  <td className="py-3 pr-4 text-white/60">{p.method}</td>
                  <td className="py-3 pr-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${statusColor[p.status]}`}>{p.status}</span>
                  </td>
                  <td className="py-3 pr-4 text-white/50">{p.date}</td>
                  <td className="py-3">
                    <button className="text-indigo-400 hover:text-indigo-300 text-xs flex items-center gap-1">
                      <Download className="w-3 h-3" /> PDF
                    </button>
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
