"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Menu, X, Sun, Moon, ChevronDown } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Plans", href: "/plans" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Verify Device", href: "/verify-device" },
  { label: "About", href: "/about" },
  {
    label: "Portals",
    children: [
      { label: "Customer Portal", href: "/customer/dashboard" },
      { label: "Retailer Portal", href: "/retailer/dashboard" },
      { label: "Manager Portal", href: "/manager/dashboard" },
      { label: "Admin Panel", href: "/admin/dashboard" },
    ],
  },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const resolvedTheme = mounted ? theme : "dark";
  const isDarkTheme = resolvedTheme === "dark";

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "glass border-b border-white/10 py-3" : "py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-indigo-500 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white">Hap<span className="text-indigo-400">Care</span></span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.label} className="relative">
                <button
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                  className="flex items-center gap-1 px-4 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-all text-sm"
                >
                  {link.label} <ChevronDown className="w-3 h-3" />
                </button>
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      onMouseEnter={() => setDropdownOpen(true)}
                      onMouseLeave={() => setDropdownOpen(false)}
                      className="absolute top-full left-0 mt-1 glass rounded-xl overflow-hidden min-w-48 border border-white/10"
                    >
                      {link.children.map((child) => (
                        <Link key={child.href} href={child.href} className="block px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-all">
                          {child.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link key={link.href} href={link.href!} className="px-4 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-all text-sm">
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <button onClick={() => setTheme(isDarkTheme ? "light" : "dark")} className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all">
            {isDarkTheme ? <Sun className="w-4 h-4 text-white/70" /> : <Moon className="w-4 h-4 text-white/70" />}
          </button>
          <Link href="/login" className="px-4 py-2 rounded-xl text-white/70 hover:text-white text-sm transition-all">Login</Link>
          <Link href="/register" className="px-4 py-2 rounded-xl bg-indigo-500 text-white text-sm font-medium hover:bg-indigo-600 transition-all">
            Buy Plan
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-lg bg-white/5">
          {mobileOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10 px-4 py-4 space-y-1"
          >
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label}>
                  <p className="text-white/40 text-xs uppercase tracking-wider px-3 py-2">{link.label}</p>
                  {link.children.map((child) => (
                    <Link key={child.href} href={child.href} onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5 text-sm">
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link key={link.href} href={link.href!} onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5 text-sm">
                  {link.label}
                </Link>
              )
            )}
            <div className="pt-3 flex gap-2">
              <Link href="/login" className="flex-1 text-center py-2 rounded-xl bg-white/5 text-white text-sm">Login</Link>
              <Link href="/register" className="flex-1 text-center py-2 rounded-xl bg-indigo-500 text-white text-sm font-medium">Buy Plan</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
