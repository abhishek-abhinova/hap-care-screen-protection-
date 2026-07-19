"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { Shield, Users, MapPin, Award, Target, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <h1 className="text-5xl font-bold text-white mb-4">About <span className="text-gradient">HapCare</span></h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            India's trusted mobile screen protection and device repair service platform, built to give every smartphone user peace of mind.
          </p>
          <div className="mt-6 inline-block px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20">
            <p className="text-amber-400 text-sm">⚠️ HapCare is a Device Protection & Repair Service — NOT an Insurance Company or Policy.</p>
          </div>
        </motion.div>

        {/* Mission */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: <Target className="w-6 h-6 text-indigo-400" />, title: "Our Mission", desc: "To make screen protection accessible, affordable, and hassle-free for every smartphone user in India." },
            { icon: <Heart className="w-6 h-6 text-red-400" />, title: "Our Values", desc: "Transparency, trust, and technology-first approach to device protection and repair services." },
            { icon: <Award className="w-6 h-6 text-yellow-400" />, title: "Our Promise", desc: "Fast repairs, honest service, and a seamless experience from registration to claim resolution." },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <GlassCard hover className="h-full">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4">{item.icon}</div>
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-white/50 text-sm">{item.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "50,000+", label: "Devices Protected" },
            { value: "2,500+", label: "Retail Partners" },
            { value: "150+", label: "Cities" },
            { value: "45,000+", label: "Happy Customers" },
          ].map((s, i) => (
            <GlassCard key={i}>
              <p className="text-3xl font-bold text-white">{s.value}</p>
              <p className="text-white/50 text-sm mt-1">{s.label}</p>
            </GlassCard>
          ))}
        </div>

        {/* Contact Info */}
        <GlassCard>
          <h2 className="text-white font-bold text-xl mb-6">Contact Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: <MapPin className="w-5 h-5 text-indigo-400" />, label: "Address", value: "To Be Updated" },
              { icon: <Shield className="w-5 h-5 text-cyan-400" />, label: "Email", value: "support@hapcare.in" },
              { icon: <Users className="w-5 h-5 text-emerald-400" />, label: "Phone", value: "+91 8427275044" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">{item.icon}</div>
                <div>
                  <p className="text-white/40 text-xs">{item.label}</p>
                  <p className="text-white font-medium">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
