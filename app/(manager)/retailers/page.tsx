"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { Users, TrendingUp, IndianRupee, CheckCircle2, XCircle, Search } from "lucide-react";
import { useState } from "react";

const retailers = [
  { id: "RET-001", name: "Sharma Electronics", owner: "Rajesh Sharma", city: "Delhi", phone: "+91 98765 43210", sales: 142, commission: 42600, status: "active" },
  { id: "RET-002", name: "Mobile World", owner: "Suresh Patel", city: "Mumbai", phone: "+91 87654 32109", sales: 128, commission: 38400, status: "active" },
  { id: "RET-003", name: "Tech Hub", owner: "Amit Singh", city: "Bangalore", phone: "+91 76543 21098", sales: 115, commission: 34500, status: "active" },
  { id: "RET-004", name: "Phone Palace", owner: "Priya Nair", city: "Hyderabad", phone: "+91 65432 10987", sales: 98, commission: 29400, status: "inactive" },
  { id: "RET-005", name: "Smart Gadgets", owner: "Vikram Mehta", city: "Chennai", phone: "+91 54321 09876", sales: 87, commission: 26100, status: "active" },
];

export default function RetailersPage() {
  const [search, setSearch] = useState("");
  const filtered = retailers.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.city.toLowerCase().includes(search.toLowerCase()) ||
    r.owner.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Retailers</h1>
        <p className="text-white/50 text-sm mt-1">Manage your retailer network</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total Retailers" value={24} icon={Users} color="text-indigo-400" />
        <StatCard label="Active Retailers" value={22} icon={CheckCircle2} color="text-emerald-400" />
        <StatCard label="Total Commission" value={191000} prefix="₹" icon={IndianRupee} color="text-yellow-400" />
      </div>

      <GlassCard>
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search retailers..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors text-sm"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                {["ID", "Shop Name", "Owner", "City", "Phone", "Sales", "Commission", "Status"].map((h) => (
                  <th key={h} className="text-left text-white/40 font-medium pb-3 pr-4 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((r) => (
                <tr key={r.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 pr-4 text-indigo-400 font-mono">{r.id}</td>
                  <td className="py-3 pr-4 text-white font-medium">{r.name}</td>
                  <td className="py-3 pr-4 text-white/70">{r.owner}</td>
                  <td className="py-3 pr-4 text-white/70">{r.city}</td>
                  <td className="py-3 pr-4 text-white/50">{r.phone}</td>
                  <td className="py-3 pr-4 text-white">{r.sales}</td>
                  <td className="py-3 pr-4 text-emerald-400 font-medium">₹{r.commission.toLocaleString("en-IN")}</td>
                  <td className="py-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${r.status === "active" ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}>
                      {r.status}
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
