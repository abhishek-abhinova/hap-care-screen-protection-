"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { Shield, Plus, Edit, Trash2, CheckCircle2, X } from "lucide-react";
import { useState } from "react";

const plans = [
  { id: "PLN-001", name: "Silver", price: 499, validity: "6 months", repairs: 1, deductible: 299, active: true, sales: 1240 },
  { id: "PLN-002", name: "Gold", price: 799, validity: "12 months", repairs: 2, deductible: 199, active: true, sales: 2180, popular: true },
  { id: "PLN-003", name: "Premium", price: 1299, validity: "12 months", repairs: 3, deductible: 99, active: true, sales: 1850, recommended: true },
  { id: "PLN-004", name: "Enterprise", price: 1999, validity: "24 months", repairs: 5, deductible: 0, active: true, sales: 620 },
];

export default function AdminPlansPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Protection Plans</h1>
            <p className="text-white/50 text-sm mt-1">Manage all protection plans</p>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500 text-white text-sm font-medium hover:bg-indigo-600 transition-all">
            <Plus className="w-4 h-4" /> Create Plan
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard label="Total Plans" value={4} icon={Shield} color="text-indigo-400" />
        <StatCard label="Total Sales" value={5890} icon={CheckCircle2} color="text-emerald-400" />
        <StatCard label="Active Plans" value={4} icon={Shield} color="text-cyan-400" />
        <StatCard label="Revenue" value={5840000} prefix="₹" icon={Shield} color="text-yellow-400" />
      </div>

      {showForm && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-semibold">Create New Plan</h2>
              <button onClick={() => setShowForm(false)}><X className="w-5 h-5 text-white/40" /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "Plan Name", placeholder: "e.g. Silver" },
                { label: "Price (₹)", placeholder: "e.g. 499" },
                { label: "Validity (months)", placeholder: "e.g. 6" },
                { label: "Repair Limit", placeholder: "e.g. 1" },
                { label: "Deductible (₹)", placeholder: "e.g. 299" },
              ].map((f) => (
                <div key={f.label}>
                  <label className="text-sm text-white/60 mb-1.5 block">{f.label}</label>
                  <input placeholder={f.placeholder} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors" />
                </div>
              ))}
              <div>
                <label className="text-sm text-white/60 mb-1.5 block">Description</label>
                <textarea rows={2} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors resize-none" />
              </div>
            </div>
            <button className="mt-4 px-6 py-2.5 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-all">
              Create Plan
            </button>
          </GlassCard>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {plans.map((plan, i) => (
          <motion.div key={plan.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <GlassCard className="relative">
              {plan.popular && <span className="absolute top-3 right-3 text-xs bg-yellow-500 text-black px-2 py-0.5 rounded-full font-bold">POPULAR</span>}
              {plan.recommended && <span className="absolute top-3 right-3 text-xs bg-indigo-500 text-white px-2 py-0.5 rounded-full font-bold">BEST</span>}
              <h3 className="text-white font-bold text-lg mb-1">{plan.name}</h3>
              <p className="text-2xl font-bold text-white mb-3">₹{plan.price}</p>
              <div className="space-y-1.5 mb-4 text-sm">
                <div className="flex justify-between text-white/60"><span>Validity</span><span className="text-white">{plan.validity}</span></div>
                <div className="flex justify-between text-white/60"><span>Repairs</span><span className="text-white">{plan.repairs}</span></div>
                <div className="flex justify-between text-white/60"><span>Deductible</span><span className="text-white">₹{plan.deductible}</span></div>
                <div className="flex justify-between text-white/60"><span>Total Sales</span><span className="text-emerald-400">{plan.sales}</span></div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg bg-white/5 text-white/60 text-xs hover:bg-white/10 transition-all">
                  <Edit className="w-3 h-3" /> Edit
                </button>
                <button className="flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-red-500/10 text-red-400 text-xs hover:bg-red-500/20 transition-all">
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
