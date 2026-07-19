"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { Shield, Download, QrCode, Share2 } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

export default function WarrantyPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Warranty Card</h1>
        <p className="text-white/50 text-sm mt-1">Your digital protection certificate</p>
      </div>

      <div className="max-w-md mx-auto">
        {/* Warranty Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} id="warranty-card">
          <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-600 p-0.5">
            <div className="rounded-2xl bg-[#0A0A0F] p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white font-bold">HapCare</span>
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-medium">ACTIVE</span>
              </div>

              {/* Plan Badge */}
              <div className="text-center mb-6">
                <div className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 border border-indigo-500/30 mb-2">
                  <span className="text-gradient font-bold">PREMIUM PLAN</span>
                </div>
                <p className="text-white text-xl font-bold">Screen Protection Certificate</p>
              </div>

              {/* Details */}
              <div className="space-y-3 mb-6">
                {[
                  { label: "Customer", value: "Rahul Sharma" },
                  { label: "Device", value: "Samsung Galaxy S24 Ultra" },
                  { label: "IMEI", value: "352***7890123" },
                  { label: "Plan Start", value: "Jan 15, 2024" },
                  { label: "Plan End", value: "Jan 15, 2025" },
                  { label: "Repairs Covered", value: "3 Screen Repairs" },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between text-sm">
                    <span className="text-white/40">{item.label}</span>
                    <span className="text-white font-medium">{item.value}</span>
                  </div>
                ))}
              </div>

              {/* QR Code */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div>
                  <p className="text-white/40 text-xs">Certificate ID</p>
                  <p className="text-white font-mono text-sm">HC-CERT-2024-001</p>
                  <p className="text-white/30 text-xs mt-1">Scan to verify</p>
                </div>
                <div className="bg-white p-2 rounded-xl">
                  <QRCodeSVG value="https://hapcare.in/verify/HC-CERT-2024-001" size={64} />
                </div>
              </div>

              <p className="text-white/20 text-xs text-center mt-4">
                HapCare is a Device Protection & Repair Service — NOT an Insurance Company
              </p>
            </div>
          </div>
        </motion.div>

        {/* Actions */}
        <div className="flex gap-3 mt-4">
          <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-all">
            <Download className="w-4 h-4" /> Download PDF
          </button>
          <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl glass text-white hover:bg-white/10 transition-all">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
