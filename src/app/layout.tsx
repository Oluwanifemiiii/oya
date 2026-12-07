import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, Jost } from "next/font/google";
import { ToastProvider } from "@/components/ui/Toast";
import "./globals.css";

const jost = Jost({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-jost", display: "swap" });
const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Oya · Buy and sell fashion in Lagos", template: "%s · Oya" },
  description: "Buy and sell pre-loved and new fashion in Lagos. Your money is held until your order arrives.",
  manifest: "/manifest.webmanifest",
  appleWebApp: { title: "Oya", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = { themeColor: "#15110e", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={`${jost.variable} ${plex.variable}`}>
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
