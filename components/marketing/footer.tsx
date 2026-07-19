"use client";
import Link from "next/link";
import { Shield, Mail, Phone, MapPin, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Protection Plans", href: "/plans" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Verify Device", href: "/verify-device" },
    { label: "Track Claim", href: "/customer/claims" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Become a Retailer", href: "/retailer/dashboard" },
    { label: "Service Centers", href: "/about#service-centers" },
  ],
  Legal: [
    { label: "Terms & Conditions", href: "/legal/terms" },
    { label: "Privacy Policy", href: "/legal/privacy" },
    { label: "Refund Policy", href: "/legal/refund" },
    { label: "Plan Terms", href: "/legal/plan-terms" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20">
      {/* Legal Disclaimer */}
      <div className="bg-amber-500/10 border-b border-amber-500/20 py-3 px-4 text-center">
        <p className="text-amber-400 text-xs font-medium">
          ⚠️ HapCare is a Device Protection & Repair Service. It is NOT an Insurance Company or Insurance Policy.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-indigo-500 flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Hap<span className="text-indigo-400">Care</span></span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              India's trusted mobile screen protection and device repair service platform. Protecting your smartphone display since day one.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white/40 text-sm">
                <Mail className="w-4 h-4" /> support@hapcare.in
              </div>
              <div className="flex items-center gap-2 text-white/40 text-sm">
                <Phone className="w-4 h-4" /> +91 8427275044
              </div>
              <div className="flex items-center gap-2 text-white/40 text-sm">
                <MapPin className="w-4 h-4" /> India
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              {[Twitter, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all">
                  <Icon className="w-4 h-4 text-white/50" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-white font-semibold mb-4">{section}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-white/50 hover:text-white text-sm transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">© 2024 HapCare. All rights reserved.</p>
          <p className="text-white/20 text-xs">HapCare is not an insurance company. Device Protection & Repair Service only.</p>
        </div>
      </div>
    </footer>
  );
}
