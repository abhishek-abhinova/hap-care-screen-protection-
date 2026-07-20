"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { FileUploadGrid } from "@/components/ui/file-upload-grid";
import { Upload, CheckCircle2, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function UploadDevicePage() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setLoading(false);
    setDone(true);
    toast.success("Device documents uploaded successfully!");
  };

  if (done) {
    return (
      <div className="max-w-lg mx-auto">
        <GlassCard className="text-center py-10">
          <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Documents Uploaded!</h2>
          <p className="text-white/50 text-sm mb-6">Manager will review and verify within 24 hours.</p>
          <button onClick={() => setDone(false)} className="px-6 py-2.5 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-all">
            Upload Another
          </button>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Upload Device Documents</h1>
        <p className="text-white/50 text-sm mt-1">Upload invoice and device photos for verification</p>
      </motion.div>

      <GlassCard>
        <div className="space-y-6">
          <div>
            <label className="text-sm text-white/60 mb-1.5 block">Select Customer / IMEI</label>
            <input placeholder="Search customer name or IMEI..." className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors" />
          </div>

          <div>
            <label className="text-sm text-white/60 mb-2 block">Purchase Invoice</label>
            <label className="flex flex-col items-center justify-center py-8 rounded-xl border-2 border-dashed border-white/20 hover:border-indigo-400/50 cursor-pointer transition-all group">
              <input type="file" accept=".pdf,image/*" className="hidden" />
              <Upload className="w-8 h-8 text-white/30 group-hover:text-indigo-400 mb-2 transition-colors" />
              <p className="text-white/50 text-sm">Upload Invoice (PDF or Image)</p>
              <p className="text-white/30 text-xs mt-1">Max 5MB</p>
            </label>
          </div>

          <div>
            <label className="text-sm text-white/60 mb-2 block">Device Photos</label>
            <FileUploadGrid
              slots={[
                { key: "front", label: "Front" },
                { key: "back", label: "Back" },
                { key: "left", label: "Left Side" },
                { key: "right", label: "Right Side" },
                { key: "display_on", label: "Display ON" },
                { key: "display_off", label: "Display OFF" },
              ]}
              onFilesChange={() => {}}
            />
          </div>

          <div>
            <label className="text-sm text-white/60 mb-2 block">Verification Video (optional)</label>
            <label className="flex flex-col items-center justify-center py-6 rounded-xl border-2 border-dashed border-white/20 hover:border-indigo-400/50 cursor-pointer transition-all group">
              <input type="file" accept="video/*" className="hidden" />
              <Upload className="w-6 h-6 text-white/30 group-hover:text-indigo-400 mb-2 transition-colors" />
              <p className="text-white/50 text-sm">Upload Device Video</p>
              <p className="text-white/30 text-xs mt-1">Max 30MB</p>
            </label>
          </div>

          <button onClick={handleSubmit} disabled={loading} className="w-full py-3 rounded-xl bg-indigo-500 text-white font-semibold hover:bg-indigo-600 disabled:opacity-50 transition-all flex items-center justify-center gap-2">
            {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Uploading...</> : <><Upload className="w-4 h-4" /> Submit for Verification</>}
          </button>
        </div>
      </GlassCard>
    </div>
  );
}
