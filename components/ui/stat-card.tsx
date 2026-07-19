"use client";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { GlassCard } from "./glass-card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  icon: LucideIcon;
  color?: string;
  description?: string;
}

export function StatCard({ label, value, suffix = "", prefix = "", icon: Icon, color = "text-indigo-400", description }: StatCardProps) {
  const { ref, inView } = useInView({ triggerOnce: true });
  return (
    <GlassCard hover className="flex items-start gap-4">
      <div className={cn("p-3 rounded-xl bg-white/5", color.replace("text-", "bg-").replace("400", "500/10"))}>
        <Icon className={cn("w-6 h-6", color)} />
      </div>
      <div ref={ref} className="flex-1">
        <p className="text-sm text-white/50 mb-1">{label}</p>
        <p className="text-2xl font-bold text-white">
          {prefix}
          {inView ? <CountUp end={value} duration={2} separator="," /> : "0"}
          {suffix}
        </p>
        {description && <p className="text-xs text-white/40 mt-1">{description}</p>}
      </div>
    </GlassCard>
  );
}
