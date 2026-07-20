"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { Smartphone, Shield, Calendar, AlertCircle } from "lucide-react";
import Link from "next/link";

const devices = [
  {
    id: "DEV-001", model: "Samsung Galaxy S24 Ultra", brand: "Samsung", imei: "352***7890123",
    color: "Titanium Black", storage: "256GB", purchaseDate: "Jan 10, 2024",
    plan: "Premium", planStatus: "active", validity: "Jan 15, 2025", repairsUsed: 0, repairsTotal: 3,
    status: "active",
  },
  {
    id: "DEV-002", model: "iPhone 15 Pro", brand: "Apple", imei: "353***1234567",
    color: "Natural Titanium", storage: "128GB", purchaseDate: "Jun 5, 2023",
    plan: "Gold", planStatus: "expired", validity: "Jun 5, 2024", repairsUsed: 1, repairsTotal: 2,
    status: "active",
  },
];

export default function DevicesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">My Devices</h1>
          <p className="text-white/50 text-sm mt-1">Manage your registered devices</p>
        </div>
        <Link href="/register" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500 text-white text-sm font-medium hover:bg-indigo-600 transition-all">
          + Add Device
        </Link>
      </div>

      <div className="space-y-4">
        {devices.map((device, i) => (
          <motion.div key={device.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <GlassCard>
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="w-16 h-24 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Smartphone className="w-8 h-8 text-indigo-400" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-white font-bold text-lg">{device.model}</h3>
                      <p className="text-white/40 text-sm font-mono">{device.imei}</p>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${device.planStatus === "active" ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}>
                      {device.planStatus === "active" ? "Plan Active" : "Plan Expired"}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                    {[
                      { label: "Color", value: device.color },
                      { label: "Storage", value: device.storage },
                      { label: "Purchase Date", value: device.purchaseDate },
                      { label: "Plan", value: device.plan },
                    ].map((item) => (
                      <div key={item.label} className="bg-white/5 rounded-xl p-3">
                        <p className="text-white/40 text-xs mb-1">{item.label}</p>
                        <p className="text-white text-sm font-medium">{item.value}</p>
                      </div>
                    ))}
                  </div>

                  {device.planStatus === "active" && (
                    <div className="mb-4">
                      <div className="flex justify-between text-xs text-white/40 mb-1">
                        <span>Repairs used</span>
                        <span>{device.repairsUsed}/{device.repairsTotal}</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-400 rounded-full" style={{ width: `${(device.repairsUsed / device.repairsTotal) * 100}%` }} />
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {device.planStatus === "active" ? (
                      <Link href="/customer/claims" className="px-4 py-2 rounded-xl bg-indigo-500/20 text-indigo-400 text-sm hover:bg-indigo-500/30 transition-all">
                        Raise Claim
                      </Link>
                    ) : (
                      <Link href="/plans" className="px-4 py-2 rounded-xl bg-indigo-500 text-white text-sm hover:bg-indigo-600 transition-all">
                        Renew Plan
                      </Link>
                    )}
                    <Link href="/customer/warranty" className="px-4 py-2 rounded-xl glass text-white/60 text-sm hover:text-white transition-all">
                      Warranty Card
                    </Link>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
