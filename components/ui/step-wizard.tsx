"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface StepWizardProps {
  steps: { title: string; description?: string }[];
  currentStep: number;
  children: React.ReactNode;
  onNext?: () => void;
  onBack?: () => void;
  isLastStep?: boolean;
  isLoading?: boolean;
  nextLabel?: string;
}

export function StepWizard({ steps, currentStep, children, onNext, onBack, isLastStep, isLoading, nextLabel }: StepWizardProps) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Step indicators */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300",
                i < currentStep && "bg-emerald-500 text-white",
                i === currentStep && "bg-indigo-500 text-white glow-indigo",
                i > currentStep && "bg-white/10 text-white/40"
              )}>
                {i < currentStep ? "✓" : i + 1}
              </div>
              <span className={cn("text-xs mt-1 hidden md:block", i === currentStep ? "text-white" : "text-white/40")}>{step.title}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={cn("flex-1 h-0.5 mx-2", i < currentStep ? "bg-emerald-500/50" : "bg-white/10")} />
            )}
          </div>
        ))}
      </div>

      {/* Step content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <div className="mb-4">
            <h2 className="text-xl font-bold text-white">{steps[currentStep]?.title}</h2>
            {steps[currentStep]?.description && <p className="text-white/50 text-sm mt-1">{steps[currentStep].description}</p>}
          </div>
          {children}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <button
          onClick={onBack}
          disabled={currentStep === 0}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 text-white/60 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
        <button
          onClick={onNext}
          disabled={isLoading}
          className="flex items-center gap-2 px-6 py-2 rounded-xl bg-indigo-500 text-white hover:bg-indigo-600 disabled:opacity-50 transition-all font-medium"
        >
          {isLoading ? "Processing..." : isLastStep ? "Submit" : (nextLabel || "Continue")}
          {!isLastStep && <ChevronRight className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
