"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { GlassCard } from "@/components/ui/glass-card";
import { StepWizard } from "@/components/ui/step-wizard";
import { FileUploadGrid } from "@/components/ui/file-upload-grid";
import { IMEIScanner } from "@/components/imei/imei-scanner";
import { IMEILookupResult } from "@/types";
import Link from "next/link";

const STEPS = [
  { title: "OTP Login", description: "Verify your phone number" },
  { title: "Personal Info", description: "Tell us about yourself" },
  { title: "Device Info", description: "Register your device" },
  { title: "Select Plan", description: "Choose your protection plan" },
  { title: "Payment", description: "Complete your purchase" },
  { title: "Confirmation", description: "You're all set!" },
];

const PLANS = [
  { name: "Silver", price: 499, validity: "6 months", repairs: 1, deductible: 299 },
  { name: "Gold", price: 799, validity: "12 months", repairs: 2, deductible: 199, popular: true },
  { name: "Premium", price: 1299, validity: "12 months", repairs: 3, deductible: 99, recommended: true },
  { name: "Enterprise", price: 1999, validity: "24 months", repairs: 5, deductible: 0 },
];

const INDIAN_STATES = ["Andhra Pradesh","Delhi","Gujarat","Karnataka","Kerala","Maharashtra","Punjab","Rajasthan","Tamil Nadu","Telangana","Uttar Pradesh","West Bengal"];

export default function RegisterPage() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [deviceResult, setDeviceResult] = useState<IMEILookupResult | null>(null);
  const [agreed, setAgreed] = useState(false);

  const sendOTP = async () => {
    if (phone.length !== 10) { toast.error("Enter valid 10-digit number"); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setOtpSent(true);
    setLoading(false);
    toast.success("OTP sent to +91 " + phone);
  };

  const next = async () => {
    if (step === 3 && !selectedPlan) { toast.error("Please select a plan"); return; }
    if (step === 3 && !agreed) { toast.error("Please agree to Terms & Conditions"); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    setLoading(false);
  };

  const back = () => setStep((s) => Math.max(s - 1, 0));

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-2xl">
      <GlassCard>
        <StepWizard
          steps={STEPS}
          currentStep={step}
          onNext={next}
          onBack={back}
          isLastStep={step === STEPS.length - 1}
          isLoading={loading}
          nextLabel={step === 4 ? "Pay Now" : undefined}
        >
          {/* Step 0: OTP */}
          {step === 0 && (
            <div className="space-y-4">
              <div>
                <label className="text-sm text-white/60 mb-1.5 block">Mobile Number</label>
                <div className="flex gap-2">
                  <div className="px-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white/60 text-sm">+91</div>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    placeholder="10-digit mobile number"
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>
              {!otpSent ? (
                <button onClick={sendOTP} disabled={loading || phone.length !== 10} className="w-full py-3 rounded-xl bg-indigo-500 text-white font-semibold hover:bg-indigo-600 disabled:opacity-40 transition-all flex items-center justify-center gap-2">
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : null} Send OTP
                </button>
              ) : (
                <div>
                  <label className="text-sm text-white/60 mb-1.5 block">Enter OTP</label>
                  <input
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    placeholder="6-digit OTP"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors text-center text-2xl tracking-widest"
                  />
                  <button onClick={sendOTP} className="text-indigo-400 text-sm mt-2 hover:text-indigo-300">Resend OTP</button>
                </div>
              )}
              <div className="pt-2">
                <label className="text-sm text-white/60 mb-1.5 block">Email (optional)</label>
                <input type="email" placeholder="you@example.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors" />
              </div>
            </div>
          )}

          {/* Step 1: Personal Info */}
          {step === 1 && (
            <div className="space-y-4">
              {[
                { label: "Full Name", placeholder: "Your full name" },
                { label: "Address", placeholder: "House/Flat, Street, Area" },
                { label: "District", placeholder: "Your district" },
                { label: "PIN Code", placeholder: "6-digit PIN code" },
              ].map((f) => (
                <div key={f.label}>
                  <label className="text-sm text-white/60 mb-1.5 block">{f.label}</label>
                  <input placeholder={f.placeholder} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors" />
                </div>
              ))}
              <div>
                <label className="text-sm text-white/60 mb-1.5 block">State</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500 transition-colors">
                  <option value="">Select State</option>
                  {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          )}

          {/* Step 2: Device Info */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <p className="text-white/60 text-sm mb-3">Scan or enter your device IMEI</p>
                <IMEIScanner onDeviceFound={(r) => setDeviceResult(r)} />
              </div>
              {deviceResult && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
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
                  <div>
                    <label className="text-sm text-white/60 mb-2 block">Device Photos</label>
                    <FileUploadGrid
                      slots={[
                        { key: "front", label: "Front" },
                        { key: "back", label: "Back" },
                        { key: "left", label: "Left Side" },
                        { key: "right", label: "Right Side" },
                        { key: "display_on", label: "Display ON" },
                        { key: "display_off", label: "Display OFF" },
                      ]}
                      onFilesChange={() => {}}
                    />
                  </div>
                  <div>
                    <label className="text-sm text-white/60 mb-1.5 block">Purchase Invoice</label>
                    <label className="flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-dashed border-white/20 hover:border-indigo-400/50 cursor-pointer transition-all text-white/40 hover:text-white/60">
                      <input type="file" accept=".pdf,image/*" className="hidden" />
                      Upload Invoice (PDF or Image)
                    </label>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Select Plan */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PLANS.map((plan) => (
                  <button
                    key={plan.name}
                    onClick={() => setSelectedPlan(plan.name)}
                    className={`relative text-left p-4 rounded-xl border transition-all ${selectedPlan === plan.name ? "border-indigo-500 bg-indigo-500/10" : "border-white/10 bg-white/5 hover:border-white/20"}`}
                  >
                    {plan.popular && <span className="absolute top-2 right-2 text-xs bg-yellow-500 text-black px-2 py-0.5 rounded-full font-bold">POPULAR</span>}
                    {plan.recommended && <span className="absolute top-2 right-2 text-xs bg-indigo-500 text-white px-2 py-0.5 rounded-full font-bold">BEST</span>}
                    <p className="text-white font-bold">{plan.name}</p>
                    <p className="text-2xl font-bold text-white">₹{plan.price}</p>
                    <p className="text-white/40 text-xs">{plan.validity} • {plan.repairs} repair{plan.repairs > 1 ? "s" : ""} • ₹{plan.deductible} deductible</p>
                  </button>
                ))}
              </div>
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                <p className="text-amber-400 text-xs">⚠️ HapCare is a Device Protection & Repair Service — NOT an Insurance Company or Policy.</p>
              </div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1 accent-indigo-500" />
                <span className="text-white/60 text-sm">
                  I agree to the{" "}
                  <Link href="/legal/terms" className="text-indigo-400 hover:underline">Terms & Conditions</Link>,{" "}
                  <Link href="/legal/privacy" className="text-indigo-400 hover:underline">Privacy Policy</Link>, and{" "}
                  <Link href="/legal/plan-terms" className="text-indigo-400 hover:underline">Plan Terms</Link>.
                </span>
              </label>
            </div>
          )}

          {/* Step 4: Payment */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h3 className="text-white font-semibold mb-3">Order Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-white/60"><span>Plan</span><span className="text-white">{selectedPlan} Plan</span></div>
                  <div className="flex justify-between text-white/60"><span>Amount</span><span className="text-white">₹{PLANS.find(p => p.name === selectedPlan)?.price || 0}</span></div>
                  <div className="flex justify-between text-white/60"><span>GST (18%)</span><span className="text-white">₹{Math.round((PLANS.find(p => p.name === selectedPlan)?.price || 0) * 0.18)}</span></div>
                  <div className="border-t border-white/10 pt-2 flex justify-between font-bold"><span className="text-white">Total</span><span className="text-indigo-400">₹{Math.round((PLANS.find(p => p.name === selectedPlan)?.price || 0) * 1.18)}</span></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {["UPI", "Credit/Debit Card", "Net Banking", "Wallet"].map((m) => (
                  <button key={m} className="py-3 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/50 text-white/70 hover:text-white text-sm transition-all">
                    {m}
                  </button>
                ))}
              </div>
              <button className="w-full py-3 rounded-xl bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition-all">
                Pay with Razorpay
              </button>
            </div>
          )}

          {/* Step 5: Confirmation */}
          {step === 5 && (
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 className="w-10 h-10 text-emerald-400" />
              </motion.div>
              <h2 className="text-2xl font-bold text-white mb-2">Plan Activated!</h2>
              <p className="text-white/50 mb-8">Your {selectedPlan} protection plan is now active. Your device is protected.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/customer/dashboard" className="px-6 py-2.5 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-all">
                  Go to Dashboard
                </Link>
                <Link href="/customer/warranty" className="px-6 py-2.5 rounded-xl glass text-white font-medium hover:bg-white/10 transition-all">
                  Download Warranty Card
                </Link>
              </div>
            </motion.div>
          )}
        </StepWizard>
      </GlassCard>
    </motion.div>
  );
}
