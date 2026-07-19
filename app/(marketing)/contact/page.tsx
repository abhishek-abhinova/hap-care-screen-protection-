"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
    toast.success("Message sent! We'll get back to you within 24 hours.");
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-3">Contact Us</h1>
          <p className="text-white/50">We're here to help. Reach out to us anytime.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-4">
            {[
              { icon: <Mail className="w-5 h-5 text-indigo-400" />, label: "Email", value: "support@hapcare.in", sub: "We reply within 24 hours" },
              { icon: <Phone className="w-5 h-5 text-emerald-400" />, label: "Phone", value: "+91 8427275044", sub: "Mon–Sat, 9AM–6PM" },
              { icon: <MapPin className="w-5 h-5 text-cyan-400" />, label: "Address", value: "To Be Updated", sub: "India" },
            ].map((item, i) => (
              <GlassCard key={i}>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">{item.icon}</div>
                  <div>
                    <p className="text-white/40 text-xs">{item.label}</p>
                    <p className="text-white font-medium">{item.value}</p>
                    <p className="text-white/30 text-xs mt-0.5">{item.sub}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <GlassCard>
              {sent ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                  <h3 className="text-white font-bold text-lg">Message Sent!</h3>
                  <p className="text-white/50 text-sm mt-1">We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="text-white font-semibold mb-4">Send a Message</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { label: "Full Name", placeholder: "Your name" },
                      { label: "Phone Number", placeholder: "+91 XXXXX XXXXX" },
                    ].map((f) => (
                      <div key={f.label}>
                        <label className="text-sm text-white/60 mb-1.5 block">{f.label}</label>
                        <input placeholder={f.placeholder} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors" />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="text-sm text-white/60 mb-1.5 block">Email</label>
                    <input type="email" placeholder="you@example.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors" />
                  </div>
                  <div>
                    <label className="text-sm text-white/60 mb-1.5 block">Subject</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500 transition-colors">
                      <option>General Inquiry</option>
                      <option>Claim Support</option>
                      <option>Plan Information</option>
                      <option>Retailer Partnership</option>
                      <option>Technical Issue</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm text-white/60 mb-1.5 block">Message</label>
                    <textarea rows={4} placeholder="How can we help you?" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors resize-none" />
                  </div>
                  <button type="submit" disabled={loading} className="w-full py-3 rounded-xl bg-indigo-500 text-white font-semibold hover:bg-indigo-600 disabled:opacity-50 transition-all flex items-center justify-center gap-2">
                    {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Sending...</> : <><Send className="w-4 h-4" /> Send Message</>}
                  </button>
                </form>
              )}
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}
