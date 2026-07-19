"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { Users, Shield, CreditCard, Smartphone, Search, Plus, Filter } from "lucide-react";
import { useState } from "react";

const users = [
  { id: "USR-001", name: "Rahul Sharma", email: "rahul@example.com", phone: "+91 98765 43210", role: "customer", status: "active", joined: "Jan 15, 2024" },
  { id: "USR-002", name: "Sharma Electronics", email: "sharma@retail.com", phone: "+91 87654 32109", role: "retailer", status: "active", joined: "Dec 10, 2023" },
  { id: "USR-003", name: "Vikram Mehta", email: "vikram@hapcare.in", phone: "+91 76543 21098", role: "manager", status: "active", joined: "Nov 5, 2023" },
  { id: "USR-004", name: "TechFix Center", email: "techfix@service.com", phone: "+91 65432 10987", role: "service_center", status: "active", joined: "Oct 20, 2023" },
  { id: "USR-005", name: "Priya Patel", email: "priya@example.com", phone: "+91 54321 09876", role: "customer", status: "inactive", joined: "Sep 15, 2023" },
];

const roleColors: Record<string, string> = {
  customer: "bg-indigo-500/20 text-indigo-400",
  retailer: "bg-cyan-500/20 text-cyan-400",
  manager: "bg-purple-500/20 text-purple-400",
  service_center: "bg-yellow-500/20 text-yellow-400",
  super_admin: "bg-red-500/20 text-red-400",
};

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">User Management</h1>
        <p className="text-white/50 text-sm mt-1">Manage all platform users</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard label="Total Users" value={45120} icon={Users} color="text-indigo-400" />
        <StatCard label="Customers" value={42580} icon={Users} color="text-cyan-400" />
        <StatCard label="Retailers" value={2540} icon={Shield} color="text-purple-400" />
        <StatCard label="Managers" value={18} icon={Users} color="text-yellow-400" />
      </div>

      <GlassCard>
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors text-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass text-white/60 hover:text-white text-sm transition-all">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-500 text-white text-sm font-medium hover:bg-indigo-600 transition-all">
            <Plus className="w-4 h-4" /> Add User
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                {["ID", "Name", "Email", "Phone", "Role", "Status", "Joined", "Actions"].map((h) => (
                  <th key={h} className="text-left text-white/40 font-medium pb-3 pr-4 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 pr-4 text-indigo-400 font-mono text-xs">{u.id}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 text-xs font-bold flex-shrink-0">
                        {u.name.charAt(0)}
                      </div>
                      <span className="text-white">{u.name}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-white/60">{u.email}</td>
                  <td className="py-3 pr-4 text-white/60">{u.phone}</td>
                  <td className="py-3 pr-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${roleColors[u.role]}`}>{u.role}</span>
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${u.status === "active" ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-white/50">{u.joined}</td>
                  <td className="py-3">
                    <button className="text-indigo-400 hover:text-indigo-300 text-xs">Edit</button>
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
