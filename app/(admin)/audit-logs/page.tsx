"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { ScrollText, Shield, User, Clock } from "lucide-react";

const logs = [
  { id: "LOG-001", action: "Plan Activated", entity: "Premium Plan", user: "Sharma Electronics (Retailer)", ip: "192.168.1.10", time: "2 min ago", type: "success" },
  { id: "LOG-002", action: "Claim Approved", entity: "HC-2024-012", user: "Vikram Mehta (Manager)", ip: "192.168.1.11", time: "15 min ago", type: "success" },
  { id: "LOG-003", action: "Device Rejected", entity: "DEV-103", user: "Priya Nair (Manager)", ip: "192.168.1.12", time: "32 min ago", type: "warning" },
  { id: "LOG-004", action: "New Retailer Added", entity: "Smart Gadgets", user: "Admin", ip: "192.168.1.1", time: "1 hour ago", type: "info" },
  { id: "LOG-005", action: "Failed Login Attempt", entity: "admin@hapcare.in", user: "Unknown", ip: "103.45.67.89", time: "2 hours ago", type: "error" },
  { id: "LOG-006", action: "Plan Created", entity: "Enterprise Plan", user: "Admin", ip: "192.168.1.1", time: "3 hours ago", type: "info" },
  { id: "LOG-007", action: "Payment Refunded", entity: "PAY-004", user: "Admin", ip: "192.168.1.1", time: "4 hours ago", type: "warning" },
  { id: "LOG-008", action: "User Deactivated", entity: "USR-005", user: "Admin", ip: "192.168.1.1", time: "5 hours ago", type: "warning" },
];

const typeConfig: Record<string, { color: string; dot: string }> = {
  success: { color: "text-emerald-400", dot: "bg-emerald-400" },
  warning: { color: "text-yellow-400", dot: "bg-yellow-400" },
  error: { color: "text-red-400", dot: "bg-red-400" },
  info: { color: "text-indigo-400", dot: "bg-indigo-400" },
};

export default function AuditLogsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Audit Logs</h1>
        <p className="text-white/50 text-sm mt-1">Complete activity trail for compliance and security</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total Events Today" value={248} icon={ScrollText} color="text-indigo-400" />
        <StatCard label="Security Alerts" value={3} icon={Shield} color="text-red-400" />
        <StatCard label="Active Sessions" value={42} icon={User} color="text-emerald-400" />
      </div>

      <GlassCard>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-semibold">Activity Log</h2>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg glass text-white/50 text-sm hover:text-white transition-all">
            <Clock className="w-4 h-4" /> Last 24 hours
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                {["Log ID", "Action", "Entity", "User", "IP Address", "Time", "Type"].map((h) => (
                  <th key={h} className="text-left text-white/40 font-medium pb-3 pr-4 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 pr-4 text-white/40 font-mono text-xs">{log.id}</td>
                  <td className="py-3 pr-4 text-white font-medium">{log.action}</td>
                  <td className="py-3 pr-4 text-white/60">{log.entity}</td>
                  <td className="py-3 pr-4 text-white/60">{log.user}</td>
                  <td className="py-3 pr-4 text-white/40 font-mono text-xs">{log.ip}</td>
                  <td className="py-3 pr-4 text-white/40">{log.time}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-1.5">
                      <div className={`w-2 h-2 rounded-full ${typeConfig[log.type].dot}`} />
                      <span className={`text-xs ${typeConfig[log.type].color}`}>{log.type}</span>
                    </div>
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
