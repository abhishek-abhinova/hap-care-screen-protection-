"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { IMEIScanner } from "@/components/imei/imei-scanner";
import { IMEILookupResult } from "@/types";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

export default function IMEIScannerPage() {
  const [foundDevice, setFoundDevice] = useState<IMEILookupResult | null>(null);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">IMEI Scanner</h1>
        <p className="text-white/50 text-sm mt-1">Scan or enter IMEI to verify and register a device</p>
      </motion.div>

      <div className="max-w-lg mx-auto">
        <GlassCard>
          <IMEIScanner onDeviceFound={(r) => setFoundDevice(r)} />
        </GlassCard>

        {foundDevice && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
            <Link href="/retailer/register-customer">
              <GlassCard hover className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Proceed to Register Customer</p>
                  <p className="text-white/50 text-sm">Device verified — {foundDevice.brand} {foundDevice.model}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-indigo-400" />
              </GlassCard>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
