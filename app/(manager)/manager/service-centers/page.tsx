"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { Building2, CheckCircle2, Wrench, MapPin, Phone, Plus } from "lucide-react";

const centers = [
  { id: "SC-001", name: "TechFix Delhi", city: "Delhi", address: "Connaught Place, New Delhi", phone: "+91 11 2345 6789", activeRepairs: 8, completed: 142, status: "active" },
  { id: "SC-002", name: "QuickRepair Mumbai", city: "Mumbai", address: "Andheri West, Mumbai", phone: "+91 22 3456 7890", activeRepairs: 5, completed: 128, status: "active" },
  { id: "SC-003", name: "ScreenPro Bangalore", city: "Bangalore", address: "Koramangala, Bangalore", phone: "+91 80 4567 8901", activeRepairs: 3, completed: 98, status: "active" },
  { id: "SC-004", name: "MobileCare Hyderabad", city: "Hyderabad", address: "Banjara Hills, Hyderabad", phone: "+91 40 5678 9012", activeRepairs: 0, completed: 76, status: "inactive" },
];

export default function ManagerServiceCentersPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Service Centers</h1>
            <p className="text-white/50 text-sm mt-1">Authorized repair centers in your region</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500 text-white text-sm font-medium hover:bg-indigo-600 transition-all">
            <Plus className="w-4 h-4" /> Add Center
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total Centers" value={centers.length} icon={Building2} color="text-indigo-400" />
        <StatCard label="Active Centers" value={centers.filter(c => c.status === "active").length} icon={CheckCircle2} color="text-emerald-400" />
        <StatCard label="Active Repairs" value={centers.reduce((a, c) => a + c.activeRepairs, 0)} icon={Wrench} color="text-yellow-400" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {centers.map((center, i) => (
          <motion.div key={center.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <GlassCard hover>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{center.name}</h3>
                    <p className="text-white/40 text-xs font-mono">{center.id}</p>
                  </div>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${center.status === "active" ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}>
                  {center.status}
                </span>
              </div>
              <div className="space-y-1.5 mb-4">
                <div className="flex items-center gap-2 text-white/50 text-sm"><MapPin className="w-4 h-4" /> {center.address}</div>
                <div className="flex items-center gap-2 text-white/50 text-sm"><Phone className="w-4 h-4" /> {center.phone}</div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white/5 rounded-lg p-2 text-center">
                  <p className="text-white/40 text-xs">Active Repairs</p>
                  <p className="text-white font-bold">{center.activeRepairs}</p>
                </div>
                <div className="bg-white/5 rounded-lg p-2 text-center">
                  <p className="text-white/40 text-xs">Total Completed</p>
                  <p className="text-emerald-400 font-bold">{center.completed}</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
