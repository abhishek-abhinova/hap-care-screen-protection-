"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { FileText, CheckCircle2, XCircle, Building2, Eye } from "lucide-react";

const pendingClaims = [
  { id: "HC-2024-012", customer: "Sneha Reddy", device: "Pixel 8", imei: "354***7890", type: "Screen Damage", submitted: "1 hour ago", photos: 4, plan: "Premium" },
  { id: "HC-2024-011", customer: "Karan Mehta", device: "Samsung S23", imei: "352***4567", type: "Display Crack", submitted: "3 hours ago", photos: 3, plan: "Gold" },
  { id: "HC-2024-010", customer: "Divya Nair", device: "iPhone 14", imei: "353***8901", type: "Touch Not Working", submitted: "5 hours ago", photos: 5, plan: "Premium" },
];

const serviceCenters = ["TechFix Delhi", "QuickRepair Mumbai", "ScreenPro Bangalore", "MobileCare Hyderabad"];

export default function PendingClaimsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Pending Claims</h1>
        <p className="text-white/50 text-sm mt-1">Review and approve service requests</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Pending Claims" value={3} icon={FileText} color="text-yellow-400" />
        <StatCard label="Approved Today" value={7} icon={CheckCircle2} color="text-emerald-400" />
        <StatCard label="Rejected Today" value={1} icon={XCircle} color="text-red-400" />
      </div>

      <div className="space-y-4">
        {pendingClaims.map((claim, i) => (
          <motion.div key={claim.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <GlassCard>
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-indigo-400 font-mono text-sm">{claim.id}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400">Pending Review</span>
                  </div>
                  <h3 className="text-white font-semibold">{claim.customer}</h3>
                  <p className="text-white/50 text-sm">{claim.device} • {claim.imei}</p>
                </div>
                <div className="text-right">
                  <p className="text-white/40 text-xs">{claim.submitted}</p>
                  <p className="text-white/60 text-sm mt-1">{claim.plan} Plan</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
                <div className="bg-white/5 rounded-lg p-2">
                  <p className="text-white/40 text-xs">Damage Type</p>
                  <p className="text-white text-sm">{claim.type}</p>
                </div>
                <div className="bg-white/5 rounded-lg p-2">
                  <p className="text-white/40 text-xs">Photos Uploaded</p>
                  <p className="text-white text-sm">{claim.photos} photos</p>
                </div>
                <div className="bg-white/5 rounded-lg p-2">
                  <p className="text-white/40 text-xs">Plan</p>
                  <p className="text-white text-sm">{claim.plan}</p>
                </div>
              </div>

              <div className="mb-4">
                <label className="text-sm text-white/60 mb-1.5 block">Assign Service Center</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:border-indigo-500 transition-colors text-sm">
                  <option value="">Select service center...</option>
                  {serviceCenters.map((sc) => <option key={sc}>{sc}</option>)}
                </select>
              </div>

              <div className="flex flex-wrap gap-2">
                <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-400 text-sm hover:bg-emerald-500/30 transition-all font-medium">
                  <CheckCircle2 className="w-4 h-4" /> Approve & Assign
                </button>
                <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-500/20 text-red-400 text-sm hover:bg-red-500/30 transition-all font-medium">
                  <XCircle className="w-4 h-4" /> Reject
                </button>
                <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl glass text-white/60 text-sm hover:text-white transition-all">
                  <Eye className="w-4 h-4" /> View Photos
                </button>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
