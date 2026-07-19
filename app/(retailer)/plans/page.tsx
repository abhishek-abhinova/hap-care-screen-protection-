"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { Shield, CheckCircle2, X } from "lucide-react";
import Link from "next/link";

const plans = [
  { name: "Silver", price: 499, validity: "6 months", repairs: 1, deductible: 299, color: "from-slate-500/20 to-slate-600/20", border: "border-slate-500/30" },
  { name: "Gold", price: 799, validity: "12 months", repairs: 2, deductible: 199, color: "from-yellow-500/20 to-amber-600/20", border: "border-yellow-500/30", popular: true },
  { name: "Premium", price: 1299, validity: "12 months", repairs: 3, deductible: 99, color: "from-indigo-500/20 to-purple-600/20", border: "border-indigo-500/30", recommended: true },
  { name: "Enterprise", price: 1999, validity: "24 months", repairs: 5, deductible: 0, color: "from-cyan-500/20 to-blue-600/20", border: "border-cyan-500/30" },
];

export default function RetailerPlansPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Protection Plans</h1>
        <p className="text-white/50 text-sm mt-1">Activate plans for your customers</p>
      </motion.div>

      <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
        <p className="text-amber-400 text-sm">⚠️ HapCare is a Device Protection & Repair Service — NOT an Insurance Company or Policy.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {plans.map((plan, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <div className={`relative rounded-2xl bg-gradient-to-b ${plan.color} border ${plan.border} p-5 h-full flex flex-col`}>
              {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-yellow-500 text-black text-xs font-bold rounded-full">POPULAR</div>}
              {plan.recommended && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-indigo-500 text-white text-xs font-bold rounded-full">BEST</div>}
              <h3 className="text-white font-bold text-lg mb-1">{plan.name}</h3>
              <p className="text-3xl font-bold text-white mb-1">₹{plan.price}</p>
              <p className="text-white/40 text-xs mb-4">{plan.validity}</p>
              <ul className="space-y-1.5 flex-1 mb-4 text-sm">
                <li className="flex items-center gap-2 text-white/70"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> {plan.repairs} Screen Repair{plan.repairs > 1 ? "s" : ""}</li>
                <li className="flex items-center gap-2 text-white/70"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> ₹{plan.deductible} Deductible</li>
                <li className="flex items-center gap-2 text-white/70"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Doorstep Pickup</li>
              </ul>
              <Link href="/retailer/register-customer" className="block text-center py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium transition-all text-sm">
                Activate for Customer
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
