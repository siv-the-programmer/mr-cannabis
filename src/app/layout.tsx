import type { Metadata, Viewport } from "next";
import "./globals.css";
import { DemoProvider } from "@/lib/store";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileTabs from "@/components/MobileTabs";

export const metadata: Metadata = {
  title: "Mr Cannabis — Members Club | Cape Town",
  description: "Mr Cannabis Members Club, Cape Town. Browse the menu, apply for membership, manage your portal and digital card, and enquire via WhatsApp.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#141412",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@500;600;700;800&display=swap" rel="stylesheet" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%23141412'/><text x='50' y='68' font-size='56' text-anchor='middle' fill='%23F6F5F0' font-family='Arial' font-weight='bold'>M</text><circle cx='74' cy='70' r='7' fill='%23C9A86A'/></svg>" />
      </head>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased overflow-x-hidden">
        <DemoProvider>
          <Navbar />
          <main className="pb-[76px] lg:pb-0">{children}</main>
          <div className="pb-[76px] lg:pb-0"><Footer /></div>
          <MobileTabs />
        </DemoProvider>
      </body>
    </html>
  );
}
