"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { StepWizard } from "@/components/ui/step-wizard";
import { FileUploadGrid } from "@/components/ui/file-upload-grid";
import { IMEIScanner } from "@/components/imei/imei-scanner";
import { IMEILookupResult } from "@/types";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

const STEPS = [
  { title: "Customer Info", description: "Enter customer details" },
  { title: "Device & IMEI", description: "Scan and verify device" },
  { title: "Upload Documents", description: "Upload invoice and photos" },
  { title: "Select Plan", description: "Choose protection plan" },
  { title: "Confirmation", description: "Review and submit" },
];

const PLANS = [
  { name: "Silver", price: 499, validity: "6 months", repairs: 1, deductible: 299 },
  { name: "Gold", price: 799, validity: "12 months", repairs: 2, deductible: 199, popular: true },
  { name: "Premium", price: 1299, validity: "12 months", repairs: 3, deductible: 99, recommended: true },
  { name: "Enterprise", price: 1999, validity: "24 months", repairs: 5, deductible: 0 },
];

const STATES = ["Delhi", "Maharashtra", "Karnataka", "Tamil Nadu", "Telangana", "Gujarat", "Rajasthan", "Punjab", "West Bengal", "Uttar Pradesh"];

export default function RegisterCustomerPage() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [deviceResult, setDeviceResult] = useState<IMEILookupResult | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const next = async () => {
    if (step === 3 && !selectedPlan) { toast.error("Please select a plan"); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    if (step === STEPS.length - 1) { setDone(true); }
    else { setStep((s) => s + 1); }
    setLoading(false);
  };

  if (done) {
    return (
      <div className="max-w-lg mx-auto">
        <GlassCard className="text-center py-10">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }}>
            <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
          </motion.div>
          <h2 className="text-2xl font-bold text-white mb-2">Customer Registered!</h2>
          <p className="text-white/50 mb-6">Device registered and plan activated successfully.</p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => { setStep(0); setDone(false); setSelectedPlan(null); setDeviceResult(null); }} className="px-5 py-2.5 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-all">
              Register Another
            </button>
            <Link href="/retailer/dashboard" className="px-5 py-2.5 rounded-xl glass text-white font-medium hover:bg-white/10 transition-all">
              Dashboard
            </Link>
          </div>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Register Customer</h1>
        <p className="text-white/50 text-sm mt-1">Complete all steps to activate protection plan</p>
      </div>

      <GlassCard>
        <StepWizard steps={STEPS} currentStep={step} onNext={next} onBack={() => setStep((s) => Math.max(s - 1, 0))} isLastStep={step === STEPS.length - 1} isLoading={loading}>
          {step === 0 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Full Name", placeholder: "Customer full name" },
                  { label: "Mobile Number", placeholder: "10-digit number" },
                  { label: "Email", placeholder: "customer@email.com" },
                  { label: "PIN Code", placeholder: "6-digit PIN" },
                ].map((f) => (
                  <div key={f.label}>
                    <label className="text-sm text-white/60 mb-1.5 block">{f.label}</label>
                    <input placeholder={f.placeholder} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors" />
                  </div>
                ))}
              </div>
              <div>
                <label className="text-sm text-white/60 mb-1.5 block">Address</label>
                <textarea rows={2} placeholder="Full address" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors resize-none" />
              </div>
              <div>
                <label className="text-sm text-white/60 mb-1.5 block">State</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500 transition-colors">
                  <option value="">Select State</option>
                  {STATES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <p className="text-white/60 text-sm">Scan or enter the device IMEI number</p>
              <IMEIScanner onDeviceFound={(r) => setDeviceResult(r)} />
              {deviceResult && (
                <div className="grid grid-cols-2 gap-3 mt-4">
                  {[
                    { label: "Purchase Date", type: "date" },
                    { label: "Purchase Price (₹)", type: "number" },
                  ].map((f) => (
                    <div key={f.label}>
                      <label className="text-sm text-white/60 mb-1.5 block">{f.label}</label>
                      <input type={f.type} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500 transition-colors" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="text-sm text-white/60 mb-2 block">Purchase Invoice</label>
                <label className="flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-dashed border-white/20 hover:border-indigo-400/50 cursor-pointer transition-all text-white/40 hover:text-white/60">
                  <input type="file" accept=".pdf,image/*" className="hidden" />
                  Upload Invoice (PDF or Image)
                </label>
              </div>
              <div>
                <label className="text-sm text-white/60 mb-2 block">Device Photos</label>
                <FileUploadGrid
                  slots={[
                    { key: "front", label: "Front" },
                    { key: "back", label: "Back" },
                    { key: "left", label: "Left" },
                    { key: "right", label: "Right" },
                    { key: "display_on", label: "Display ON" },
                    { key: "display_off", label: "Display OFF" },
                  ]}
                  onFilesChange={() => {}}
                />
              </div>
              <div>
                <label className="text-sm text-white/60 mb-2 block">Verification Video (optional)</label>
                <label className="flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-dashed border-white/20 hover:border-indigo-400/50 cursor-pointer transition-all text-white/40 hover:text-white/60">
                  <input type="file" accept="video/*" className="hidden" />
                  Upload Device Video (max 30MB)
                </label>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                <p className="text-amber-400 text-xs">⚠️ HapCare is a Device Protection & Repair Service — NOT an Insurance Company or Policy.</p>
              </div>
              {PLANS.map((plan) => (
                <button
                  key={plan.name}
                  onClick={() => setSelectedPlan(plan.name)}
                  className={`w-full text-left p-4 rounded-xl border transition-all relative ${selectedPlan === plan.name ? "border-indigo-500 bg-indigo-500/10" : "border-white/10 bg-white/5 hover:border-white/20"}`}
                >
                  {plan.popular && <span className="absolute top-3 right-3 text-xs bg-yellow-500 text-black px-2 py-0.5 rounded-full font-bold">POPULAR</span>}
                  {plan.recommended && <span className="absolute top-3 right-3 text-xs bg-indigo-500 text-white px-2 py-0.5 rounded-full font-bold">BEST</span>}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-bold">{plan.name}</p>
                      <p className="text-white/40 text-xs">{plan.validity} · {plan.repairs} repair{plan.repairs > 1 ? "s" : ""} · ₹{plan.deductible} deductible</p>
                    </div>
                    <p className="text-xl font-bold text-white">₹{plan.price}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h3 className="text-white font-semibold">Review & Confirm</h3>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Plan Selected", value: selectedPlan || "—" },
                  { label: "Device", value: deviceResult ? `${deviceResult.brand} ${deviceResult.model}` : "—" },
                  { label: "IMEI", value: deviceResult?.imei || "—" },
                  { label: "Plan Amount", value: `₹${PLANS.find(p => p.name === selectedPlan)?.price || 0}` },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between py-2 border-b border-white/5">
                    <span className="text-white/50">{item.label}</span>
                    <span className="text-white font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
              <p className="text-white/40 text-xs">Customer will be notified via SMS after plan activation.</p>
            </div>
          )}
        </StepWizard>
      </GlassCard>
    </div>
  );
}
