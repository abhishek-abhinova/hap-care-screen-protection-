"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { IMEIScanner } from "@/components/imei/imei-scanner";
import { Shield, MapPin, Phone, Mail } from "lucide-react";

export default function VerifyDevicePage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm mb-4">
            <Shield className="w-4 h-4" /> Free Device Verification
          </div>
          <h1 className="text-4xl font-bold text-white mb-3">Verify Your Device</h1>
          <p className="text-white/50 max-w-lg mx-auto">
            Enter your device IMEI to check eligibility, blacklist status, and risk score instantly.
          </p>
        </motion.div>

        <div className="max-w-lg mx-auto">
          <GlassCard>
            <IMEIScanner />
          </GlassCard>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {[
            { icon: <Shield className="w-6 h-6 text-indigo-400" />, title: "Blacklist Check", desc: "Instantly verify if your device is blacklisted or reported stolen" },
            { icon: <Shield className="w-6 h-6 text-emerald-400" />, title: "Eligibility Check", desc: "Find out if your device qualifies for a HapCare protection plan" },
            { icon: <Shield className="w-6 h-6 text-cyan-400" />, title: "Risk Score", desc: "Get a device risk score to understand your protection needs" },
          ].map((item, i) => (
            <GlassCard key={i} hover>
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-3">{item.icon}</div>
              <h3 className="text-white font-semibold mb-1">{item.title}</h3>
              <p className="text-white/50 text-sm">{item.desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
