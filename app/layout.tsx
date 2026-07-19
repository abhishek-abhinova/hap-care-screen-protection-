import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { Toaster } from "sonner";
import QueryProvider from "@/components/ui/query-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HapCare – Mobile Screen Protection Platform",
  description: "India's Trusted Mobile Screen Protection & Device Repair Service Platform",
  keywords: "screen protection, mobile repair, device protection, HapCare",
  openGraph: {
    title: "HapCare – Protect Your Smartphone Display",
    description: "India's Trusted Mobile Screen Protection Platform",
    url: "https://hapcare.in",
    siteName: "HapCare",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <QueryProvider>
            {children}
            <Toaster richColors position="top-right" />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
