"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { CreditCard, TrendingUp, Download, Filter } from "lucide-react";

const payments = [
  { id: "PAY-001", desc: "Premium Plan Purchase", amount: 1531, method: "UPI", status: "success", date: "Jan 15, 2024" },
  { id: "PAY-002", desc: "Claim Deductible", amount: 99, method: "UPI", status: "success", date: "Jan 16, 2024" },
  { id: "PAY-003", desc: "Gold Plan Renewal", amount: 943, method: "Card", status: "success", date: "Dec 10, 2023" },
  { id: "PAY-004", desc: "Silver Plan Purchase", amount: 589, method: "Net Banking", status: "refunded", date: "Nov 5, 2023" },
];

const statusColor: Record<string, string> = {
  success: "bg-emerald-500/20 text-emerald-400",
  refunded: "bg-yellow-500/20 text-yellow-400",
  failed: "bg-red-500/20 text-red-400",
  pending: "bg-white/10 text-white/40",
};

export default function PaymentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Payment History</h1>
          <p className="text-white/50 text-sm mt-1">All your transactions</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-white/60 hover:text-white text-sm transition-all">
          <Download className="w-4 h-4" /> Export
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total Paid" value={3162} prefix="₹" icon={CreditCard} color="text-indigo-400" />
        <StatCard label="Transactions" value={4} icon={TrendingUp} color="text-emerald-400" />
        <StatCard label="Refunds" value={589} prefix="₹" icon={CreditCard} color="text-yellow-400" />
      </div>

      <GlassCard>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-semibold">Transactions</h2>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 text-white/50 text-sm hover:bg-white/10 transition-all">
            <Filter className="w-4 h-4" /> Filter
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                {["Transaction ID", "Description", "Amount", "Method", "Status", "Date", "Invoice"].map((h) => (
                  <th key={h} className="text-left text-white/40 font-medium pb-3 pr-4 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {payments.map((p) => (
                <tr key={p.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 pr-4 text-indigo-400 font-mono">{p.id}</td>
                  <td className="py-3 pr-4 text-white">{p.desc}</td>
                  <td className="py-3 pr-4 text-white font-medium">₹{p.amount.toLocaleString("en-IN")}</td>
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
