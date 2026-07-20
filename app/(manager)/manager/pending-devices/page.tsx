"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StatCard } from "@/components/ui/stat-card";
import { Smartphone, CheckCircle2, XCircle, Clock, Eye, MessageSquare } from "lucide-react";

const pendingDevices = [
  { id: "DEV-101", customer: "Amit Kumar", phone: "+91 98765 43210", device: "Samsung Galaxy S24 Ultra", imei: "352***1234", submitted: "2 hours ago", risk: 85, docs: ["Invoice", "Front", "Back", "Display ON", "Display OFF"] },
  { id: "DEV-102", customer: "Priya Patel", phone: "+91 87654 32109", device: "iPhone 15 Pro", imei: "353***5678", submitted: "4 hours ago", risk: 72, docs: ["Invoice", "Front", "Back"] },
  { id: "DEV-103", customer: "Ravi Singh", phone: "+91 76543 21098", device: "OnePlus 12", imei: "867***9012", submitted: "6 hours ago", risk: 45, docs: ["Invoice", "Front"] },
  { id: "DEV-104", customer: "Neha Sharma", phone: "+91 65432 10987", device: "Pixel 8 Pro", imei: "354***3456", submitted: "8 hours ago", risk: 91, docs: ["Invoice", "Front", "Back", "Display ON", "Display OFF", "Video"] },
];

export default function PendingDevicesPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Pending Device Verification</h1>
        <p className="text-white/50 text-sm mt-1">Review and verify submitted devices</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Pending Review" value={8} icon={Clock} color="text-yellow-400" />
        <StatCard label="Approved Today" value={12} icon={CheckCircle2} color="text-emerald-400" />
        <StatCard label="Rejected Today" value={2} icon={XCircle} color="text-red-400" />
      </div>

      <div className="space-y-4">
        {pendingDevices.map((device, i) => (
          <motion.div key={device.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <GlassCard>
              <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-indigo-400 font-mono text-sm">{device.id}</span>
                        <span className="text-white/30 text-xs">•</span>
                        <span className="text-white/40 text-xs">{device.submitted}</span>
                      </div>
                      <h3 className="text-white font-semibold">{device.customer}</h3>
                      <p className="text-white/50 text-sm">{device.phone}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white/40 text-xs mb-1">Risk Score</p>
                      <span className={`text-lg font-bold ${device.risk >= 80 ? "text-emerald-400" : device.risk >= 50 ? "text-yellow-400" : "text-red-400"}`}>
                        {device.risk}/100
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
                    <div className="bg-white/5 rounded-lg p-2">
                      <p className="text-white/40 text-xs">Device</p>
                      <p className="text-white text-sm">{device.device}</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2">
                      <p className="text-white/40 text-xs">IMEI</p>
                      <p className="text-white text-sm font-mono">{device.imei}</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2">
                      <p className="text-white/40 text-xs">Documents</p>
                      <p className="text-white text-sm">{device.docs.length} uploaded</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {device.docs.map((doc) => (
                      <span key={doc} className="text-xs px-2 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">{doc}</span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-400 text-sm hover:bg-emerald-500/30 transition-all font-medium">
                      <CheckCircle2 className="w-4 h-4" /> Approve
                    </button>
                    <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-500/20 text-red-400 text-sm hover:bg-red-500/30 transition-all font-medium">
                      <XCircle className="w-4 h-4" /> Reject
                    </button>
                    <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-yellow-500/20 text-yellow-400 text-sm hover:bg-yellow-500/30 transition-all font-medium">
                      <MessageSquare className="w-4 h-4" /> Request Docs
                    </button>
                    <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl glass text-white/60 text-sm hover:text-white transition-all">
                      <Eye className="w-4 h-4" /> View All
                    </button>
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
