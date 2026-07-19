"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Download, Printer, ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface LegalSection {
  id: string;
  title: string;
  content: string;
}

interface LegalLayoutProps {
  title: string;
  effectiveDate: string;
  sections: LegalSection[];
  showAgreeButton?: boolean;
}

export function LegalLayout({ title, effectiveDate, sections, showAgreeButton }: LegalLayoutProps) {
  const [search, setSearch] = useState("");
  const [openSections, setOpenSections] = useState<Set<string>>(new Set([sections[0]?.id]));
  const [activeSection, setActiveSection] = useState(sections[0]?.id);

  const toggle = (id: string) => {
    const next = new Set(openSections);
    next.has(id) ? next.delete(id) : next.add(id);
    setOpenSections(next);
    setActiveSection(id);
  };

  const filtered = sections.filter(
    (s) => !search || s.title.toLowerCase().includes(search.toLowerCase()) || s.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">{title}</h1>
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-white/40 text-sm">Effective Date: {effectiveDate}</span>
            <span className="px-2 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs">
              HapCare is NOT an Insurance Company
            </span>
          </div>
        </motion.div>

        <div className="flex gap-8">
          {/* Sticky TOC */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24 glass rounded-2xl p-4 max-h-[calc(100vh-8rem)] overflow-y-auto">
              <p className="text-white/40 text-xs uppercase tracking-wider mb-3">Contents</p>
              <nav className="space-y-1">
                {sections.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => { toggle(s.id); document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" }); }}
                    className={cn(
                      "w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex items-center gap-2",
                      activeSection === s.id ? "bg-indigo-500/20 text-indigo-400" : "text-white/50 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <ChevronRight className="w-3 h-3 flex-shrink-0" />
                    <span className="truncate">{s.title}</span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Search & Actions */}
            <div className="flex flex-wrap gap-3 mb-6">
              <div className="flex-1 min-w-48 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search within document..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-white/20 outline-none focus:border-indigo-500 transition-colors text-sm"
                />
              </div>
              <button onClick={() => window.print()} className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass text-white/60 hover:text-white text-sm transition-all">
                <Printer className="w-4 h-4" /> Print
              </button>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass text-white/60 hover:text-white text-sm transition-all">
                <Download className="w-4 h-4" /> PDF
              </button>
            </div>

            {/* Sections */}
            <div className="space-y-3">
              {filtered.map((section, i) => (
                <motion.div
                  key={section.id}
                  id={section.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="glass rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => toggle(section.id)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-all"
                  >
                    <h3 className="text-white font-semibold">{section.title}</h3>
                    <ChevronDown className={cn("w-5 h-5 text-white/40 transition-transform flex-shrink-0", openSections.has(section.id) && "rotate-180")} />
                  </button>
                  {openSections.has(section.id) && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="px-5 pb-5 border-t border-white/10"
                    >
                      <div className="pt-4 text-white/70 text-sm leading-relaxed whitespace-pre-line">
                        {section.content}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>

            {showAgreeButton && (
              <div className="mt-8 p-6 glass rounded-2xl">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" className="mt-1 accent-indigo-500" />
                  <span className="text-white/70 text-sm">
                    I have read, understood, and agree to these terms. I understand that HapCare is a Device Protection & Repair Service and NOT an insurance provider.
                  </span>
                </label>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
