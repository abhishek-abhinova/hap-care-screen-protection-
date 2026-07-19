"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  onClick?: () => void;
}

export function GlassCard({ children, className, hover = false, glow = false, onClick }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.02, y: -2 } : undefined}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={cn(
        "glass rounded-2xl p-6",
        glow && "glow-indigo",
        hover && "cursor-pointer",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
