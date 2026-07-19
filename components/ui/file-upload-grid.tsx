"use client";
import { useState, useCallback } from "react";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface FileUploadGridProps {
  slots: { key: string; label: string }[];
  onFilesChange: (files: Record<string, File>) => void;
}

export function FileUploadGrid({ slots, onFilesChange }: FileUploadGridProps) {
  const [previews, setPreviews] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<Record<string, File>>({});

  const handleFile = useCallback((key: string, file: File) => {
    const url = URL.createObjectURL(file);
    const newPreviews = { ...previews, [key]: url };
    const newFiles = { ...files, [key]: file };
    setPreviews(newPreviews);
    setFiles(newFiles);
    onFilesChange(newFiles);
  }, [previews, files, onFilesChange]);

  const removeFile = useCallback((key: string) => {
    const newPreviews = { ...previews };
    const newFiles = { ...files };
    delete newPreviews[key];
    delete newFiles[key];
    setPreviews(newPreviews);
    setFiles(newFiles);
    onFilesChange(newFiles);
  }, [previews, files, onFilesChange]);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {slots.map((slot) => (
        <div key={slot.key} className="relative">
          <AnimatePresence>
            {previews[slot.key] ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative aspect-square rounded-xl overflow-hidden border border-white/10"
              >
                <img src={previews[slot.key]} alt={slot.label} className="w-full h-full object-cover" />
                <button
                  onClick={() => removeFile(slot.key)}
                  className="absolute top-2 right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center"
                >
                  <X className="w-3 h-3 text-white" />
                </button>
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-xs text-white text-center py-1">{slot.label}</div>
              </motion.div>
            ) : (
              <label className="aspect-square rounded-xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-400/50 hover:bg-indigo-500/5 transition-all group">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && handleFile(slot.key, e.target.files[0])}
                />
                <ImageIcon className="w-6 h-6 text-white/30 group-hover:text-indigo-400 mb-2 transition-colors" />
                <span className="text-xs text-white/40 group-hover:text-white/60 text-center px-2">{slot.label}</span>
              </label>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
