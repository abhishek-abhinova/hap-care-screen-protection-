"use client";
import { useState } from "react";
import { Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white/40 hover:text-white/70 transition-all text-sm"
      >
        <Search className="w-4 h-4" />
        <span className="hidden md:block">Search IMEI, customer, claim...</span>
        <kbd className="hidden md:block text-xs bg-white/10 px-1.5 py-0.5 rounded">⌘K</kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl glass rounded-2xl overflow-hidden"
            >
              <div className="flex items-center gap-3 p-4 border-b border-white/10">
                <Search className="w-5 h-5 text-white/40" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by IMEI, customer name, phone, claim ID..."
                  className="flex-1 bg-transparent text-white placeholder-white/30 outline-none"
                />
                <button onClick={() => setOpen(false)}><X className="w-5 h-5 text-white/40" /></button>
              </div>
              <div className="p-4">
                {query.length === 0 ? (
                  <div className="space-y-1">
                    {["Search by IMEI number", "Search by customer name", "Search by phone number", "Search by claim ID", "Search by order ID"].map((hint) => (
                      <div key={hint} className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-white/50 text-sm">
                        <Search className="w-4 h-4" /> {hint}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-white/40 text-sm text-center py-4">Searching for "{query}"...</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
