"use client";
import { motion } from "framer-motion";
import { CheckCircle2, AlertTriangle, XCircle, Shield, Smartphone, Wifi, Cpu, HardDrive, Calendar, Globe, ChevronRight } from "lucide-react";
import { IMEILookupResult } from "@/types";
import { getRiskColor, getRiskLabel, getRiskBg, maskIMEI } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface DeviceResultCardProps {
  result: IMEILookupResult;
  onProceed?: () => void;
}

export function DeviceResultCard({ result, onProceed }: DeviceResultCardProps) {
  const riskColor = getRiskColor(result.riskScore);
  const riskLabel = getRiskLabel(result.riskScore);
  const riskBg = getRiskBg(result.riskScore);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 p-6 border-b border-white/10">
        <div className="flex items-start gap-4">
          <div className="w-16 h-24 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
            <Smartphone className="w-8 h-8 text-indigo-400" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span className="text-emerald-400 text-sm font-medium">IMEI Verified</span>
            </div>
            <h3 className="text-xl font-bold text-white">{result.brand} {result.model}</h3>
            <p className="text-white/50 text-sm">{result.modelNumber}</p>
            <p className="text-white/30 text-xs font-mono mt-1">{maskIMEI(result.imei)}</p>
          </div>
        </div>
      </div>

      {/* Specs Grid */}
      <div className="p-6 grid grid-cols-2 gap-3">
        {[
          { icon: <HardDrive className="w-4 h-4" />, label: "Storage", value: result.storage },
          { icon: <Cpu className="w-4 h-4" />, label: "Processor", value: result.processor },
          { icon: <Wifi className="w-4 h-4" />, label: "Network", value: result.network },
          { icon: <Calendar className="w-4 h-4" />, label: "Released", value: result.releaseYear.toString() },
          { icon: <Globe className="w-4 h-4" />, label: "Country", value: result.country },
          { icon: <Smartphone className="w-4 h-4" />, label: "OS", value: result.androidVersion },
        ].map((item) => (
          <div key={item.label} className="bg-white/5 rounded-xl p-3">
            <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
              {item.icon} {item.label}
            </div>
            <p className="text-white text-sm font-medium">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Status Row */}
      <div className="px-6 pb-4 grid grid-cols-3 gap-3">
        <StatusBadge
          label="Blacklist"
          value={result.blacklistStatus === "clean" ? "Clean" : "Blacklisted"}
          ok={result.blacklistStatus === "clean"}
        />
        <StatusBadge
          label="Activation"
          value={result.activationStatus === "active" ? "Active" : "Inactive"}
          ok={result.activationStatus === "active"}
        />
        <StatusBadge
          label="Eligibility"
          value={result.eligible ? "Eligible" : "Not Eligible"}
          ok={result.eligible}
        />
      </div>

      {/* Risk Score */}
      <div className="px-6 pb-6">
        <div className="bg-white/5 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-white/50" />
              <span className="text-sm text-white/60">Device Risk Score</span>
            </div>
            <span className={cn("text-sm font-bold", riskColor)}>{riskLabel}</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${result.riskScore}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={cn("h-full rounded-full", riskBg)}
            />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-xs text-white/30">0</span>
            <span className={cn("text-xs font-bold", riskColor)}>{result.riskScore}/100</span>
            <span className="text-xs text-white/30">100</span>
          </div>
        </div>
      </div>

      {/* CTA */}
      {onProceed && (
        <div className="px-6 pb-6">
          <button
            onClick={onProceed}
            className="w-full py-3 rounded-xl bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition-all flex items-center justify-center gap-2"
          >
            Proceed to Register Device <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </motion.div>
  );
}

function StatusBadge({ label, value, ok }: { label: string; value: string; ok: boolean }) {
  return (
    <div className="bg-white/5 rounded-xl p-3 text-center">
      <p className="text-white/40 text-xs mb-1">{label}</p>
      <div className={cn("flex items-center justify-center gap-1 text-xs font-medium", ok ? "text-emerald-400" : "text-red-400")}>
        {ok ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
        {value}
      </div>
    </div>
  );
}
