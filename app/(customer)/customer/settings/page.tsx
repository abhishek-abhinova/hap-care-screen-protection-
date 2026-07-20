"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { User, Bell, Shield, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function CustomerSettingsPage() {
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    toast.success("Settings saved!");
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-white/50 text-sm mt-1">Manage your account preferences</p>
      </motion.div>

      <GlassCard>
        <div className="flex items-center gap-3 mb-4">
          <User className="w-5 h-5 text-indigo-400" />
          <h2 className="text-white font-semibold">Profile</h2>
        </div>
        <div className="space-y-4">
          {[
            { label: "Full Name", defaultValue: "Rahul Sharma" },
            { label: "Email", defaultValue: "rahul@example.com" },
            { label: "Phone", defaultValue: "+91 98765 43210" },
          ].map((f) => (
            <div key={f.label}>
              <label className="text-sm text-white/60 mb-1.5 block">{f.label}</label>
              <input defaultValue={f.defaultValue} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500 transition-colors" />
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard>
        <div className="flex items-center gap-3 mb-4">
          <Bell className="w-5 h-5 text-cyan-400" />
          <h2 className="text-white font-semibold">Notifications</h2>
        </div>
        <div className="space-y-3">
          {["Claim status updates", "Plan expiry reminders", "Payment receipts", "Promotional offers"].map((item) => (
            <div key={item} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
              <span className="text-white/70 text-sm">{item}</span>
              <input type="checkbox" defaultChecked className="accent-indigo-500 w-4 h-4" />
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard>
        <div className="flex items-center gap-3 mb-4">
          <Shield className="w-5 h-5 text-purple-400" />
          <h2 className="text-white font-semibold">Security</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-sm text-white/60 mb-1.5 block">Current Password</label>
            <input type="password" placeholder="••••••••" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors" />
          </div>
          <div>
            <label className="text-sm text-white/60 mb-1.5 block">New Password</label>
            <input type="password" placeholder="••••••••" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors" />
          </div>
        </div>
      </GlassCard>

      <button onClick={handleSave} disabled={loading} className="w-full py-3 rounded-xl bg-indigo-500 text-white font-semibold hover:bg-indigo-600 disabled:opacity-50 transition-all flex items-center justify-center gap-2">
        {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Saving...</> : "Save Changes"}
      </button>
    </div>
  );
}
