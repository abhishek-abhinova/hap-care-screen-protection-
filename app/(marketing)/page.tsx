"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Shield, Smartphone, CheckCircle2, ArrowRight, Star, Zap, Lock, HeadphonesIcon, BarChart3, Users, MapPin, Award } from "lucide-react";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import { GlassCard } from "@/components/ui/glass-card";

const stats = [
  { label: "Devices Registered", value: 50000, suffix: "+" },
  { label: "Claims Approved", value: 12000, suffix: "+" },
  { label: "Retailers", value: 2500, suffix: "+" },
  { label: "Cities Covered", value: 150, suffix: "+" },
  { label: "Happy Customers", value: 45000, suffix: "+" },
];

const steps = [
  { icon: <Users className="w-6 h-6" />, title: "Visit Retailer", desc: "Walk into any HapCare authorized retailer near you" },
  { icon: <Smartphone className="w-6 h-6" />, title: "Register Device", desc: "Retailer scans your IMEI and registers your device" },
  { icon: <Shield className="w-6 h-6" />, title: "Choose Plan", desc: "Select from Silver, Gold, Premium or Enterprise plans" },
  { icon: <CheckCircle2 className="w-6 h-6" />, title: "Verification", desc: "Our team verifies your device within 24 hours" },
  { icon: <Zap className="w-6 h-6" />, title: "Plan Activated", desc: "Your protection plan is activated instantly" },
  { icon: <Award className="w-6 h-6" />, title: "Get Warranty Card", desc: "Download your digital warranty card" },
];

const features = [
  { icon: <Shield className="w-6 h-6 text-indigo-400" />, title: "Screen Protection", desc: "Covers accidental screen damage with fast repair turnaround" },
  { icon: <Zap className="w-6 h-6 text-cyan-400" />, title: "Quick Repairs", desc: "Authorized service centers across 150+ cities in India" },
  { icon: <Lock className="w-6 h-6 text-purple-400" />, title: "IMEI Verification", desc: "Advanced IMEI intelligence to verify and protect your device" },
  { icon: <BarChart3 className="w-6 h-6 text-emerald-400" />, title: "Real-time Tracking", desc: "Track your repair status in real-time from your dashboard" },
  { icon: <HeadphonesIcon className="w-6 h-6 text-yellow-400" />, title: "24/7 Support", desc: "Dedicated customer support via phone, email and WhatsApp" },
  { icon: <MapPin className="w-6 h-6 text-red-400" />, title: "Doorstep Pickup", desc: "We pick up your device from your doorstep for repair" },
];

const plans = [
  { name: "Silver", price: 499, validity: "6 months", repairs: 1, deductible: 299, color: "from-slate-500/20 to-slate-600/20", border: "border-slate-500/30" },
  { name: "Gold", price: 799, validity: "12 months", repairs: 2, deductible: 199, color: "from-yellow-500/20 to-amber-600/20", border: "border-yellow-500/30", popular: true },
  { name: "Premium", price: 1299, validity: "12 months", repairs: 3, deductible: 99, color: "from-indigo-500/20 to-purple-600/20", border: "border-indigo-500/30", recommended: true },
  { name: "Enterprise", price: 1999, validity: "24 months", repairs: 5, deductible: 0, color: "from-cyan-500/20 to-blue-600/20", border: "border-cyan-500/30" },
];

const testimonials = [
  { name: "Rahul Sharma", city: "Delhi", rating: 5, text: "My phone screen cracked and HapCare replaced it within 2 days. Amazing service!" },
  { name: "Priya Patel", city: "Mumbai", rating: 5, text: "The IMEI verification process was so smooth. Got my warranty card instantly." },
  { name: "Amit Kumar", city: "Bangalore", rating: 5, text: "Best screen protection plan in India. Highly recommend the Premium plan." },
  { name: "Sneha Reddy", city: "Hyderabad", rating: 5, text: "Doorstep pickup and delivery made the whole repair process hassle-free." },
];

const faqs = [
  { q: "Is HapCare an insurance company?", a: "No. HapCare is a Device Protection & Repair Service. It is NOT an insurance company or insurance policy." },
  { q: "What does the plan cover?", a: "The plan covers accidental screen/display damage to your registered mobile device during the active plan period." },
  { q: "How do I raise a claim?", a: "Log in to your HapCare dashboard, go to Claims, and submit a service request with damage photos and description." },
  { q: "How long does repair take?", a: "Repair time depends on device model and spare part availability. Typically 2-5 business days." },
  { q: "Can I use any repair shop?", a: "No. Repairs must be done only through HapCare-authorized service centers to maintain plan validity." },
  { q: "What is the deductible?", a: "A deductible is a small fee you pay when raising a claim. It varies by plan — Gold plan has ₹199, Premium has ₹99." },
];

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, inView } = useInView({ triggerOnce: true });
  return (
    <div ref={ref} className="text-center">
      <p className="text-3xl md:text-4xl font-bold text-white">
        {inView ? <CountUp end={value} duration={2} separator="," /> : "0"}{suffix}
      </p>
      <p className="text-white/50 text-sm mt-1">{label}</p>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/30 via-[#0A0A0F] to-cyan-900/20" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm mb-6">
              <Shield className="w-4 h-4" /> India's #1 Screen Protection Platform
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Protect Your<br />
              <span className="text-gradient">Smartphone</span><br />
              Display
            </h1>
            <p className="text-xl text-white/60 mb-8 max-w-lg">
              India's Trusted Mobile Screen Protection & Device Repair Service Platform. Get covered in minutes.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <Link href="/register" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition-all glow-indigo">
                Buy Plan <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/retailer/dashboard" className="flex items-center gap-2 px-6 py-3 rounded-xl glass text-white font-semibold hover:bg-white/10 transition-all">
                Become Retailer
              </Link>
              <Link href="/customer/claims" className="flex items-center gap-2 px-6 py-3 rounded-xl glass text-white/70 hover:text-white transition-all">
                Track Claim
              </Link>
            </div>
            <p className="text-amber-400/80 text-xs">
              ⚠️ HapCare is a Device Protection & Repair Service — NOT an Insurance Company or Policy.
            </p>
          </motion.div>

          {/* Floating Phone */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex items-center justify-center"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="w-64 h-[500px] rounded-[3rem] bg-gradient-to-b from-indigo-500/30 to-purple-500/30 border border-white/20 backdrop-blur-xl flex flex-col items-center justify-center shadow-2xl glow-indigo">
                <Shield className="w-20 h-20 text-indigo-400 mb-4" />
                <p className="text-white font-bold text-lg">Protected</p>
                <p className="text-white/50 text-sm">Premium Plan Active</p>
                <div className="mt-6 px-6 w-full">
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "75%" }}
                      transition={{ duration: 2, delay: 1 }}
                      className="h-full bg-indigo-400 rounded-full"
                    />
                  </div>
                  <p className="text-white/30 text-xs mt-1 text-center">9 months remaining</p>
                </div>
              </div>
              {/* Floating badges */}
              <motion.div animate={{ x: [0, 10, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -left-16 top-20 glass rounded-xl px-3 py-2">
                <p className="text-emerald-400 text-xs font-medium">✓ IMEI Verified</p>
              </motion.div>
              <motion.div animate={{ x: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute -right-16 bottom-20 glass rounded-xl px-3 py-2">
                <p className="text-cyan-400 text-xs font-medium">⚡ Claim Approved</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {stats.map((s) => <StatCounter key={s.label} {...s} />)}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-white/50 max-w-xl mx-auto">Get your device protected in 6 simple steps</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard hover className="h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 flex-shrink-0">
                      {step.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-indigo-400 font-bold">STEP {i + 1}</span>
                      </div>
                      <h3 className="text-white font-semibold mb-1">{step.title}</h3>
                      <p className="text-white/50 text-sm">{step.desc}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Why Choose HapCare?</h2>
            <p className="text-white/50 max-w-xl mx-auto">Enterprise-grade protection for your everyday device</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <GlassCard hover className="h-full">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4">{f.icon}</div>
                  <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                  <p className="text-white/50 text-sm">{f.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-4">
            <h2 className="text-4xl font-bold text-white mb-4">Protection Plans</h2>
            <p className="text-white/50 max-w-xl mx-auto mb-2">Choose the plan that fits your needs</p>
            <p className="text-amber-400/80 text-xs">HapCare is a Device Protection & Repair Service — NOT an Insurance Company or Policy.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {plans.map((plan, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className={`relative rounded-2xl bg-gradient-to-b ${plan.color} border ${plan.border} p-6 h-full flex flex-col`}>
                  {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-yellow-500 text-black text-xs font-bold rounded-full">POPULAR</div>}
                  {plan.recommended && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-indigo-500 text-white text-xs font-bold rounded-full">RECOMMENDED</div>}
                  <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
                  <p className="text-3xl font-bold text-white mb-1">₹{plan.price}</p>
                  <p className="text-white/40 text-sm mb-6">Valid for {plan.validity}</p>
                  <ul className="space-y-2 flex-1 mb-6">
                    <li className="flex items-center gap-2 text-white/70 text-sm"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> {plan.repairs} Screen Repair{plan.repairs > 1 ? "s" : ""}</li>
                    <li className="flex items-center gap-2 text-white/70 text-sm"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> ₹{plan.deductible} Deductible</li>
                    <li className="flex items-center gap-2 text-white/70 text-sm"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Doorstep Pickup</li>
                    <li className="flex items-center gap-2 text-white/70 text-sm"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Digital Warranty Card</li>
                  </ul>
                  <Link href="/register" className="block text-center py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium transition-all text-sm">
                    Get Started
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">What Customers Say</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <GlassCard className="h-full">
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
                  </div>
                  <p className="text-white/70 text-sm mb-4">"{t.text}"</p>
                  <div>
                    <p className="text-white font-medium text-sm">{t.name}</p>
                    <p className="text-white/40 text-xs">{t.city}</p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Frequently Asked Questions</h2>
          </motion.div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <GlassCard className="bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 border-indigo-500/20">
            <h2 className="text-4xl font-bold text-white mb-4">Ready to Protect Your Device?</h2>
            <p className="text-white/60 mb-8">Join 45,000+ happy customers who trust HapCare for their screen protection needs.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/register" className="px-8 py-3 rounded-xl bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition-all">
                Buy Protection Plan
              </Link>
              <Link href="/contact" className="px-8 py-3 rounded-xl glass text-white font-semibold hover:bg-white/10 transition-all">
                Contact Us
              </Link>
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <GlassCard className="cursor-pointer" onClick={() => setOpen(!open)}>
      <div className="flex items-center justify-between">
        <p className="text-white font-medium pr-4">{question}</p>
        <motion.div animate={{ rotate: open ? 45 : 0 }} className="text-indigo-400 flex-shrink-0">
          <ArrowRight className="w-5 h-5" />
        </motion.div>
      </div>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        className="overflow-hidden"
      >
        <p className="text-white/50 text-sm mt-3 pt-3 border-t border-white/10">{answer}</p>
      </motion.div>
    </GlassCard>
  );
}

// Need useState import for FAQItem
import { useState } from "react";
