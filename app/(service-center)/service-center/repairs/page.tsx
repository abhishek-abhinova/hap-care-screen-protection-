"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { Wrench, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { StatusTimeline } from "@/components/ui/status-timeline";
import { useState } from "react";

const repairs = [
  {
    id: "REP-001", customer: "Amit Kumar", device: "Samsung S24 Ultra", issue: "Screen Damage",
    engineer: "Raj Patel", status: "in_repair", received: "Jan 17, 9AM",
    timeline: [
      { label: "Received", timestamp: "Jan 17, 9:00 AM", status: "completed" as const },
      { label: "Diagnosis", timestamp: "Jan 17, 10:00 AM", status: "completed" as const },
      { label: "Repair In Progress", timestamp: "Jan 17, 11:00 AM", status: "active" as const },
      { label: "Quality Check", status: "pending" as const },
      { label: "Ready for Delivery", status: "pending" as const },
    ],
  },
  {
    id: "REP-002", customer: "Priya Patel", device: "iPhone 15 Pro", issue: "Display Crack",
    engineer: "Suresh Kumar", status: "quality_check", received: "Jan 16, 2PM",
    timeline: [
      { label: "Received", timestamp: "Jan 16, 2:00 PM", status: "completed" as const },
      { label: "Diagnosis", timestamp: "Jan 16, 3:00 PM", status: "completed" as const },
      { label: "Repair In Progress", timestamp: "Jan 16, 4:00 PM", status: "completed" as const },
      { label: "Quality Check", timestamp: "Jan 17, 10:00 AM", status: "active" as const },
      { label: "Ready for Delivery", status: "pending" as const },
    ],
  },
];

export default function RepairsPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Repairs</h1>
        <p className="text-white/50 text-sm mt-1">Active repair jobs</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Active Repairs" value={5} icon={Wrench} color="text-indigo-400" />
        <StatCard label="Pending Pickup" value={2} icon={Clock} color="text-yellow-400" />
        <StatCard label="Completed Today" value={3} icon={CheckCircle2} color="text-emerald-400" />
      </div>

      <div className="space-y-4">
        {repairs.map((repair) => (
          <GlassCard key={repair.id}>
            <div className="flex flex-wrap items-start justify-between gap-3 mb-3 cursor-pointer" onClick={() => setExpanded(expanded === repair.id ? null : repair.id)}>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-indigo-400 font-mono text-sm">{repair.id}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${repair.status === "in_repair" ? "bg-indigo-500/20 text-indigo-400" : "bg-cyan-500/20 text-cyan-400"}`}>
                    {repair.status.replace("_", " ")}
                  </span>
                </div>
                <p className="text-white font-semibold">{repair.customer}</p>
                <p className="text-white/50 text-sm">{repair.device} · {repair.issue}</p>
                <p className="text-white/30 text-xs">Engineer: {repair.engineer} · Received: {repair.received}</p>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs hover:bg-emerald-500/30 transition-all">
                  Update Status
                </button>
              </div>
            </div>
            {expanded === repair.id && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-t border-white/10 pt-4">
                <StatusTimeline steps={repair.timeline} />
              </motion.div>
            )}
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
