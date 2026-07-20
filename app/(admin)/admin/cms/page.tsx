"use client";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { Globe, FileText, HelpCircle, Bell, Save } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const tabs = ["Homepage", "FAQs", "Notifications", "Banners"];

export default function CMSPage() {
  const [activeTab, setActiveTab] = useState("Homepage");

  const handleSave = () => toast.success("Changes saved successfully!");

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Content Management</h1>
        <p className="text-white/50 text-sm mt-1">Manage website content and notifications</p>
      </motion.div>

      <div className="flex gap-1 p-1 bg-white/5 rounded-xl w-fit">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab ? "bg-indigo-500 text-white" : "text-white/50 hover:text-white"}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Homepage" && (
        <GlassCard>
          <h2 className="text-white font-semibold mb-4">Homepage Content</h2>
          <div className="space-y-4">
            {[
              { label: "Hero Headline", value: "Protect Your Smartphone Display Without Worry" },
              { label: "Hero Subheadline", value: "India's Trusted Mobile Screen Protection Platform." },
              { label: "CTA Button Text", value: "Buy Plan" },
            ].map((f) => (
              <div key={f.label}>
                <label className="text-sm text-white/60 mb-1.5 block">{f.label}</label>
                <input defaultValue={f.value} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500 transition-colors" />
              </div>
            ))}
            <button onClick={handleSave} className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-all">
              <Save className="w-4 h-4" /> Save Changes
            </button>
          </div>
        </GlassCard>
      )}

      {activeTab === "FAQs" && (
        <GlassCard>
          <h2 className="text-white font-semibold mb-4">FAQ Management</h2>
          <div className="space-y-3">
            {[
              { q: "Is HapCare an insurance company?", a: "No. HapCare is a Device Protection & Repair Service." },
              { q: "What does the plan cover?", a: "Accidental screen/display damage to your registered device." },
            ].map((faq, i) => (
              <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <input defaultValue={faq.q} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-indigo-500 transition-colors" />
                <textarea defaultValue={faq.a} rows={2} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white/70 text-sm outline-none focus:border-indigo-500 transition-colors resize-none" />
              </div>
            ))}
            <button onClick={handleSave} className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-all">
              <Save className="w-4 h-4" /> Save FAQs
            </button>
          </div>
        </GlassCard>
      )}

      {activeTab === "Notifications" && (
        <GlassCard>
          <h2 className="text-white font-semibold mb-4">Send Notification</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-white/60 mb-1.5 block">Target Audience</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500 transition-colors">
                <option>All Users</option>
                <option>Customers Only</option>
                <option>Retailers Only</option>
                <option>Managers Only</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-white/60 mb-1.5 block">Title</label>
              <input placeholder="Notification title" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors" />
            </div>
            <div>
              <label className="text-sm text-white/60 mb-1.5 block">Message</label>
              <textarea rows={3} placeholder="Notification message..." className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors resize-none" />
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-all">
                <Bell className="w-4 h-4" /> Send Push
              </button>
              <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl glass text-white/60 hover:text-white transition-all">
                Send Email
              </button>
              <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl glass text-white/60 hover:text-white transition-all">
                Send SMS
              </button>
            </div>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
