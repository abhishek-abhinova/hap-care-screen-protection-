"use client";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

interface TimelineStep {
  label: string;
  timestamp?: string;
  status: "completed" | "active" | "pending";
  note?: string;
}

export function StatusTimeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <div className="relative">
      {steps.map((step, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          className="flex gap-4 mb-6 last:mb-0"
        >
          <div className="flex flex-col items-center">
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center z-10",
              step.status === "completed" && "bg-emerald-500/20 text-emerald-400",
              step.status === "active" && "bg-indigo-500/20 text-indigo-400 animate-pulse",
              step.status === "pending" && "bg-white/5 text-white/30"
            )}>
              {step.status === "completed" ? <CheckCircle2 className="w-5 h-5" /> :
               step.status === "active" ? <Clock className="w-5 h-5" /> :
               <Circle className="w-5 h-5" />}
            </div>
            {i < steps.length - 1 && (
              <div className={cn("w-0.5 flex-1 mt-1", step.status === "completed" ? "bg-emerald-500/40" : "bg-white/10")} />
            )}
          </div>
          <div className="pb-6">
            <p className={cn("font-medium", step.status === "pending" ? "text-white/30" : "text-white")}>{step.label}</p>
            {step.timestamp && <p className="text-xs text-white/40 mt-0.5">{step.timestamp}</p>}
            {step.note && <p className="text-xs text-white/50 mt-1 bg-white/5 rounded px-2 py-1">{step.note}</p>}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
