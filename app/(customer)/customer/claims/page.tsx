"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusTimeline } from "@/components/ui/status-timeline";
import { FileText, Plus, Upload, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const existingClaims = [
  {
    id: "HC-2024-001", device: "Samsung Galaxy S24 Ultra", type: "Screen Damage",
    date: "Jan 15, 2024", status: "pickup_scheduled",
    timeline: [
      { label: "Claim Submitted", timestamp: "Jan 15, 2:30 PM", status: "completed" as const },
      { label: "Verification", timestamp: "Jan 15, 4:00 PM", status: "completed" as const },
      { label: "Approved", timestamp: "Jan 16, 10:00 AM", status: "completed" as const },
      { label: "Pickup Scheduled", timestamp: "Jan 17, 9:00 AM", status: "active" as const },
      { label: "In Repair", status: "pending" as const },
      { label: "Quality Check", status: "pending" as const },
      { label: "Delivered", status: "pending" as const },
    ],
  },
  {
    id: "HC-2023-045", device: "iPhone 15 Pro", type: "Screen Damage",
    date: "Nov 20, 2023", status: "closed",
    timeline: [
      { label: "Claim Submitted", timestamp: "Nov 20", status: "completed" as const },
      { label: "Verification", timestamp: "Nov 20", status: "completed" as const },
      { label: "Approved", timestamp: "Nov 21", status: "completed" as const },
      { label: "Pickup Scheduled", timestamp: "Nov 22", status: "completed" as const },
      { label: "In Repair", timestamp: "Nov 23", status: "completed" as const },
      { label: "Quality Check", timestamp: "Nov 24", status: "completed" as const },
      { label: "Delivered", timestamp: "Nov 25", status: "completed" as const },
    ],
  },
];

const statusColors: Record<string, string> = {
  submitted: "bg-blue-500/20 text-blue-400",
  verification: "bg-yellow-500/20 text-yellow-400",
  approved: "bg-emerald-500/20 text-emerald-400",
  pickup_scheduled: "bg-indigo-500/20 text-indigo-400",
  in_repair: "bg-purple-500/20 text-purple-400",
  quality_check: "bg-cyan-500/20 text-cyan-400",
  delivered: "bg-emerald-500/20 text-emerald-400",
  closed: "bg-white/10 text-white/40",
  rejected: "bg-red-500/20 text-red-400",
};

export default function ClaimsPage() {
  const [showForm, setShowForm] = useState(false);
  const [selectedClaim, setSelectedClaim] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 2000));
    setSubmitting(false);
    setSubmitted(true);
    toast.success("Claim submitted successfully!");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Claims</h1>
          <p className="text-white/50 text-sm mt-1">Manage your service requests</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500 text-white text-sm font-medium hover:bg-indigo-600 transition-all">
          <Plus className="w-4 h-4" /> Raise Claim
        </button>
      </div>

      {/* Raise Claim Form */}
      {showForm && !submitted && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <GlassCard>
            <h2 className="text-white font-semibold mb-4">New Service Request</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-white/60 mb-1.5 block">Select Device</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500 transition-colors">
                  <option>Samsung Galaxy S24 Ultra (Active Plan)</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-white/60 mb-1.5 block">Damage Type</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500 transition-colors">
                  <option>Screen/Display Damage</option>
                  <option>Touchscreen Not Working</option>
                  <option>Display Cracked</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-white/60 mb-1.5 block">Describe the Damage</label>
                <textarea rows={3} placeholder="Describe how the damage occurred..." className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors resize-none" />
              </div>
              <div>
                <label className="text-sm text-white/60 mb-2 block">Damage Photos (min 3)</label>
                <label className="flex items-center justify-center gap-2 py-6 rounded-xl border-2 border-dashed border-white/20 hover:border-indigo-400/50 cursor-pointer transition-all text-white/40 hover:text-white/60">
                  <input type="file" accept="image/*" multiple className="hidden" />
                  <Upload className="w-5 h-5" /> Upload damage photos
                </label>
              </div>
              <div>
                <label className="text-sm text-white/60 mb-1.5 block">Pickup Address</label>
                <textarea rows={2} placeholder="Enter your pickup address..." className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors resize-none" />
              </div>
              <div>
                <label className="text-sm text-white/60 mb-1.5 block">Preferred Pickup Date</label>
                <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500 transition-colors" />
              </div>
              <button onClick={handleSubmit} disabled={submitting} className="w-full py-3 rounded-xl bg-indigo-500 text-white font-semibold hover:bg-indigo-600 disabled:opacity-50 transition-all flex items-center justify-center gap-2">
                {submitting ? <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</> : "Submit Claim"}
              </button>
            </div>
          </GlassCard>
        </motion.div>
      )}

      {submitted && (
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <GlassCard className="text-center py-8">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
            <h3 className="text-white font-bold text-lg">Claim Submitted!</h3>
            <p className="text-white/50 text-sm mt-1">Our team will review and contact you within 24 hours.</p>
          </GlassCard>
        </motion.div>
      )}

      {/* Existing Claims */}
      <div className="space-y-4">
        <h2 className="text-white font-semibold">Claim History</h2>
        {existingClaims.map((claim) => (
          <GlassCard key={claim.id}>
            <div className="flex items-start justify-between mb-4 cursor-pointer" onClick={() => setSelectedClaim(selectedClaim === claim.id ? null : claim.id)}>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <p className="text-white font-medium">{claim.id}</p>
                  <p className="text-white/50 text-sm">{claim.device}</p>
                  <p className="text-white/30 text-xs">{claim.type} • {claim.date}</p>
                </div>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${statusColors[claim.status]}`}>
                {claim.status.replace("_", " ").toUpperCase()}
              </span>
            </div>
            {selectedClaim === claim.id && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="border-t border-white/10 pt-4">
                <StatusTimeline steps={claim.timeline} />
              </motion.div>
            )}
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
