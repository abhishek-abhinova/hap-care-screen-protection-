"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { Package, AlertTriangle, CheckCircle2, Plus } from "lucide-react";

const inventory = [
  { part: "Samsung S24 Ultra Display", sku: "SAM-S24U-DSP", stock: 4, min: 2, price: 8500, status: "ok" },
  { part: "iPhone 15 Pro Screen", sku: "APL-15P-SCR", stock: 2, min: 3, price: 12000, status: "low" },
  { part: "OnePlus 12 Display", sku: "OP-12-DSP", stock: 6, min: 2, price: 6500, status: "ok" },
  { part: "Pixel 8 Screen", sku: "GGL-P8-SCR", stock: 1, min: 2, price: 9000, status: "low" },
  { part: "Samsung S23 Display", sku: "SAM-S23-DSP", stock: 8, min: 3, price: 7000, status: "ok" },
  { part: "iPhone 14 Screen", sku: "APL-14-SCR", stock: 3, min: 2, price: 10500, status: "ok" },
];

export default function InventoryPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Inventory</h1>
            <p className="text-white/50 text-sm mt-1">Spare parts stock management</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500 text-white text-sm font-medium hover:bg-indigo-600 transition-all">
            <Plus className="w-4 h-4" /> Add Part
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total Parts" value={inventory.length} icon={Package} color="text-indigo-400" />
        <StatCard label="Low Stock Items" value={inventory.filter(i => i.status === "low").length} icon={AlertTriangle} color="text-red-400" />
        <StatCard label="Well Stocked" value={inventory.filter(i => i.status === "ok").length} icon={CheckCircle2} color="text-emerald-400" />
      </div>

      <GlassCard>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                {["Part Name", "SKU", "Stock", "Min Required", "Unit Price", "Status"].map((h) => (
                  <th key={h} className="text-left text-white/40 font-medium pb-3 pr-4 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {inventory.map((item, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 pr-4 text-white font-medium">{item.part}</td>
                  <td className="py-3 pr-4 text-white/40 font-mono text-xs">{item.sku}</td>
                  <td className="py-3 pr-4">
                    <span className={`font-bold ${item.stock < item.min ? "text-red-400" : "text-emerald-400"}`}>{item.stock}</span>
                  </td>
                  <td className="py-3 pr-4 text-white/50">{item.min}</td>
                  <td className="py-3 pr-4 text-white">₹{item.price.toLocaleString("en-IN")}</td>
                  <td className="py-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${item.status === "ok" ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}>
                      {item.status === "ok" ? "In Stock" : "Low Stock"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
