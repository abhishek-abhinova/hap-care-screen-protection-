"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { Bell, CheckCircle2, AlertCircle, Info, XCircle } from "lucide-react";

const notifications = [
  { id: 1, title: "New Device Submitted", message: "Amit Kumar submitted Samsung S24 Ultra for verification.", type: "info", time: "2 min ago", read: false },
  { id: 2, title: "Claim Approved", message: "Claim HC-2024-012 has been approved and assigned to TechFix Delhi.", type: "success", time: "15 min ago", read: false },
  { id: 3, title: "Device Rejected", message: "DEV-103 was rejected due to incomplete documents.", type: "warning", time: "1 hour ago", read: true },
  { id: 4, title: "Low Stock Alert", message: "iPhone 15 Pro screens are running low at ScreenPro Bangalore.", type: "error", time: "2 hours ago", read: true },
  { id: 5, title: "New Retailer Registered", message: "Smart Gadgets, Chennai has been added to your region.", type: "info", time: "3 hours ago", read: true },
];

const icons = {
  success: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
  warning: <AlertCircle className="w-5 h-5 text-yellow-400" />,
  error: <XCircle className="w-5 h-5 text-red-400" />,
  info: <Info className="w-5 h-5 text-indigo-400" />,
};

export default function ManagerNotificationsPage() {
  const [items, setItems] = useState(notifications);

  const markAllRead = () => setItems(items.map((n) => ({ ...n, read: true })));

  return (
    <div className="space-y-6 max-w-2xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Notifications</h1>
            <p className="text-white/50 text-sm mt-1">{items.filter((n) => !n.read).length} unread</p>
          </div>
          <button onClick={markAllRead} className="text-indigo-400 text-sm hover:text-indigo-300 transition-colors">
            Mark all read
          </button>
        </div>
      </motion.div>

      <div className="space-y-3">
        {items.map((n, i) => (
          <motion.div key={n.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <GlassCard className={n.read ? "opacity-60" : ""}>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-0.5">{icons[n.type as keyof typeof icons]}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-white font-medium text-sm">{n.title}</p>
                    {!n.read && <span className="w-2 h-2 bg-indigo-400 rounded-full flex-shrink-0 mt-1.5" />}
                  </div>
                  <p className="text-white/50 text-sm mt-1">{n.message}</p>
                  <p className="text-white/30 text-xs mt-1">{n.time}</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
