"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { HeadphonesIcon, MessageCircle, Phone, Mail, ChevronDown, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";

const faqs = [
  { q: "How do I raise a claim?", a: "Go to Claims section in your dashboard, click 'Raise Claim', select your device, describe the damage, upload photos, and submit." },
  { q: "How long does repair take?", a: "Typically 2-5 business days depending on device model and spare part availability." },
  { q: "Can I track my repair?", a: "Yes! Go to Claims in your dashboard to see real-time status updates for your repair." },
  { q: "What is the deductible?", a: "A deductible is a small fee paid when raising a claim. It varies by plan: Silver ₹299, Gold ₹199, Premium ₹99, Enterprise ₹0." },
  { q: "How do I renew my plan?", a: "Go to My Devices, find the expired device, and click 'Renew Plan' to purchase a new protection plan." },
];

export default function SupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const handleTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    toast.success("Support ticket raised! We'll respond within 24 hours.");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Support</h1>
        <p className="text-white/50 text-sm mt-1">We're here to help you</p>
      </div>

      {/* Contact Options */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: <Phone className="w-6 h-6 text-emerald-400" />, label: "Call Us", value: "+91 8427275044", sub: "Mon–Sat, 9AM–6PM", color: "bg-emerald-500/10" },
          { icon: <Mail className="w-6 h-6 text-indigo-400" />, label: "Email Us", value: "support@hapcare.in", sub: "Reply within 24 hours", color: "bg-indigo-500/10" },
          { icon: <MessageCircle className="w-6 h-6 text-cyan-400" />, label: "WhatsApp", value: "+91 8427275044", sub: "Quick responses", color: "bg-cyan-500/10" },
        ].map((item, i) => (
          <GlassCard key={i} hover>
            <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-3`}>{item.icon}</div>
            <p className="text-white font-semibold">{item.label}</p>
            <p className="text-white/70 text-sm mt-1">{item.value}</p>
            <p className="text-white/30 text-xs mt-0.5">{item.sub}</p>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Raise Ticket */}
        <GlassCard>
          <h2 className="text-white font-semibold mb-4">Raise a Support Ticket</h2>
          <form onSubmit={handleTicket} className="space-y-4">
            <div>
              <label className="text-sm text-white/60 mb-1.5 block">Issue Type</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500 transition-colors">
                <option>Claim Issue</option>
                <option>Plan Activation</option>
                <option>Payment Problem</option>
                <option>Device Verification</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-white/60 mb-1.5 block">Describe your issue</label>
              <textarea rows={4} placeholder="Please describe your issue in detail..." className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors resize-none" />
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-xl bg-indigo-500 text-white font-semibold hover:bg-indigo-600 disabled:opacity-50 transition-all flex items-center justify-center gap-2">
              {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</> : <><Send className="w-4 h-4" /> Submit Ticket</>}
            </button>
          </form>
        </GlassCard>

        {/* FAQs */}
        <GlassCard>
          <h2 className="text-white font-semibold mb-4">Frequently Asked Questions</h2>
          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-xl bg-white/5 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-4 text-left">
                  <span className="text-white/80 text-sm font-medium pr-4">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-white/40 flex-shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-4 pb-4 text-white/50 text-sm border-t border-white/10 pt-3">
                    {faq.a}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
