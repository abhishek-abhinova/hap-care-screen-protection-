"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, QrCode, Keyboard, Upload, CheckCircle2, AlertCircle, Loader2, X } from "lucide-react";
import { validateIMEI, lookupIMEI } from "@/lib/api/imei";
import { IMEILookupResult } from "@/types";
import { DeviceResultCard } from "./device-result-card";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type ScanMode = "camera" | "manual" | "upload";

interface IMEIScannerProps {
  onDeviceFound?: (result: IMEILookupResult) => void;
}

export function IMEIScanner({ onDeviceFound }: IMEIScannerProps) {
  const [mode, setMode] = useState<ScanMode>("manual");
  const [imei, setImei] = useState("");
  const [imei2, setImei2] = useState("");
  const [dualSim, setDualSim] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IMEILookupResult | null>(null);
  const [error, setError] = useState("");
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }, []);

  useEffect(() => {
    return () => stopCamera();
  }, [stopCamera]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCameraActive(true);
    } catch {
      toast.error("Camera access denied. Please use manual entry.");
      setMode("manual");
    }
  };

  useEffect(() => {
    if (mode === "camera") startCamera();
    else stopCamera();
  }, [mode]);

  const handleLookup = async (imeiValue: string) => {
    const clean = imeiValue.replace(/\s/g, "");
    if (!validateIMEI(clean)) {
      setError("Invalid IMEI. Must be 15 digits and pass Luhn check.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const data = await lookupIMEI(clean);
      setResult(data);
      onDeviceFound?.(data);
    } catch {
      toast.error("IMEI lookup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const formatIMEIDisplay = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 15);
    return digits.replace(/(\d{5})(\d{5})?(\d{5})?/, (_, a, b, c) => [a, b, c].filter(Boolean).join(" "));
  };

  const tabs: { key: ScanMode; label: string; icon: React.ReactNode }[] = [
    { key: "camera", label: "Camera Scan", icon: <Camera className="w-4 h-4" /> },
    { key: "manual", label: "Manual Entry", icon: <Keyboard className="w-4 h-4" /> },
    { key: "upload", label: "Upload Image", icon: <Upload className="w-4 h-4" /> },
  ];

  if (result) {
    return (
      <div>
        <button onClick={() => setResult(null)} className="flex items-center gap-2 text-white/50 hover:text-white mb-4 text-sm transition-colors">
          <X className="w-4 h-4" /> Scan another device
        </button>
        <DeviceResultCard result={result} />
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* Mode Tabs */}
      <div className="flex gap-1 p-1 bg-white/5 rounded-xl mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setMode(tab.key)}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-medium transition-all",
              mode === tab.key ? "bg-indigo-500 text-white shadow-lg" : "text-white/50 hover:text-white"
            )}
          >
            {tab.icon}
            <span className="hidden sm:block">{tab.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Camera Mode */}
        {mode === "camera" && (
          <motion.div key="camera" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-black border border-white/10">
              <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
              {/* Scanner overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-48 h-48 scanner-frame">
                  {/* Animated scan line */}
                  <motion.div
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute left-0 right-0 h-0.5 bg-indigo-400/80"
                    style={{ position: "absolute" }}
                  />
                </div>
              </div>
              {!cameraActive && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/80">
                  <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
                </div>
              )}
            </div>
            <p className="text-center text-white/40 text-sm mt-3">Point camera at IMEI barcode or QR code</p>
          </motion.div>
        )}

        {/* Manual Entry Mode */}
        {mode === "manual" && (
          <motion.div key="manual" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
            <div>
              <label className="text-sm text-white/60 mb-2 block">IMEI 1 (15 digits)</label>
              <div className="relative">
                <input
                  value={formatIMEIDisplay(imei)}
                  onChange={(e) => setImei(e.target.value.replace(/\D/g, "").slice(0, 15))}
                  placeholder="Enter 15-digit IMEI number"
                  className={cn(
                    "w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors font-mono tracking-wider",
                    error ? "border-red-500" : "border-white/10"
                  )}
                />
                {imei.length === 15 && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {validateIMEI(imei) ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-400" />
                    )}
                  </div>
                )}
              </div>
              <div className="flex justify-between mt-1">
                {error && <p className="text-red-400 text-xs">{error}</p>}
                <p className="text-white/30 text-xs ml-auto">{imei.length}/15</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setDualSim(!dualSim)}
                className={cn("w-10 h-6 rounded-full transition-all relative", dualSim ? "bg-indigo-500" : "bg-white/10")}
              >
                <span className={cn("absolute top-1 w-4 h-4 bg-white rounded-full transition-all", dualSim ? "left-5" : "left-1")} />
              </button>
              <span className="text-sm text-white/60">Dual SIM device</span>
            </div>

            {dualSim && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
                <label className="text-sm text-white/60 mb-2 block">IMEI 2 (optional)</label>
                <input
                  value={formatIMEIDisplay(imei2)}
                  onChange={(e) => setImei2(e.target.value.replace(/\D/g, "").slice(0, 15))}
                  placeholder="Enter second IMEI number"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors font-mono tracking-wider"
                />
              </motion.div>
            )}

            <button
              onClick={() => handleLookup(imei)}
              disabled={imei.length < 15 || loading}
              className="w-full py-3 rounded-xl bg-indigo-500 text-white font-semibold hover:bg-indigo-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
            >
              {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Looking up device...</> : "Lookup Device"}
            </button>

            <p className="text-center text-white/30 text-xs">
              Dial *#06# on the device to find the IMEI number
            </p>
          </motion.div>
        )}

        {/* Upload Mode */}
        {mode === "upload" && (
          <motion.div key="upload" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <label className="flex flex-col items-center justify-center aspect-video rounded-2xl border-2 border-dashed border-white/20 hover:border-indigo-400/50 hover:bg-indigo-500/5 cursor-pointer transition-all group">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    toast.info("OCR processing... Please enter IMEI manually for now.");
                    setMode("manual");
                  }
                }}
              />
              <Upload className="w-10 h-10 text-white/30 group-hover:text-indigo-400 mb-3 transition-colors" />
              <p className="text-white/50 font-medium">Upload IMEI screenshot</p>
              <p className="text-white/30 text-sm mt-1">PNG, JPG up to 5MB</p>
            </label>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
