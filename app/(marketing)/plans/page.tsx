"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { CheckCircle2, X } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Silver", price: 499, validity: "6 months", repairs: 1, deductible: 299,
    color: "from-slate-500/20 to-slate-600/20", border: "border-slate-500/30",
    benefits: ["1 Screen Repair", "₹299 Deductible", "Doorstep Pickup", "Digital Warranty Card", "Email Support"],
    notIncluded: ["Multiple Repairs", "Zero Deductible", "Priority Support"],
  },
  {
    name: "Gold", price: 799, validity: "12 months", repairs: 2, deductible: 199,
    color: "from-yellow-500/20 to-amber-600/20", border: "border-yellow-500/30", popular: true,
    benefits: ["2 Screen Repairs", "₹199 Deductible", "Doorstep Pickup", "Digital Warranty Card", "Phone & Email Support", "12 Month Coverage"],
    notIncluded: ["Zero Deductible", "Priority Support"],
  },
  {
    name: "Premium", price: 1299, validity: "12 months", repairs: 3, deductible: 99,
    color: "from-indigo-500/20 to-purple-600/20", border: "border-indigo-500/30", recommended: true,
    benefits: ["3 Screen Repairs", "₹99 Deductible", "Doorstep Pickup", "Digital Warranty Card", "Priority Support", "12 Month Coverage", "Express Repair"],
    notIncluded: ["Zero Deductible"],
  },
  {
    name: "Enterprise", price: 1999, validity: "24 months", repairs: 5, deductible: 0,
    color: "from-cyan-500/20 to-blue-600/20", border: "border-cyan-500/30",
    benefits: ["5 Screen Repairs", "Zero Deductible", "Doorstep Pickup", "Digital Warranty Card", "Dedicated Support", "24 Month Coverage", "Express Repair", "Priority Queue"],
    notIncluded: [],
  },
];

export default function PlansPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-4">
          <h1 className="text-5xl font-bold text-white mb-4">Protection Plans</h1>
          <p className="text-white/50 max-w-xl mx-auto mb-3">Choose the right plan for your device. All plans include doorstep pickup and digital warranty card.</p>
          <div className="inline-block px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20">
            <p className="text-amber-400 text-sm">⚠️ HapCare is a Device Protection & Repair Service — NOT an Insurance Company or Policy.</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {plans.map((plan, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <div className={`relative rounded-2xl bg-gradient-to-b ${plan.color} border ${plan.border} p-6 h-full flex flex-col`}>
                {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-yellow-500 text-black text-xs font-bold rounded-full">MOST POPULAR</div>}
                {plan.recommended && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-indigo-500 text-white text-xs font-bold rounded-full">RECOMMENDED</div>}
                <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
                <p className="text-4xl font-bold text-white mb-1">₹{plan.price}</p>
                <p className="text-white/40 text-sm mb-6">Valid for {plan.validity}</p>
                <ul className="space-y-2 flex-1 mb-6">
                  {plan.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-white/80 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" /> {b}
                    </li>
                  ))}
                  {plan.notIncluded.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-white/30 text-sm line-through">
                      <X className="w-4 h-4 text-white/20 flex-shrink-0" /> {b}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className="block text-center py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-all">
                  Get {plan.name} Plan
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <GlassCard className="mt-12 text-center">
          <h3 className="text-white font-bold text-xl mb-2">Need help choosing?</h3>
          <p className="text-white/50 mb-4">Our team is available to help you pick the right plan for your device.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-all">
            Talk to Us
          </Link>
        </GlassCard>
      </div>
    </div>
  );
}
