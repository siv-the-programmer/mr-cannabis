import type { Metadata } from "next";
import "./globals.css";
import { DemoProvider } from "@/lib/store";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Mr Cannabis — Members Club | Cape Town",
  description: "Discover Mr Cannabis, explore our brand and become part of our members community. Membership portal and catalogue enquiry demonstration.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700;800&display=swap" rel="stylesheet" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='46' fill='%23101A13'/><text x='50' y='66' font-size='52' text-anchor='middle' fill='%23A5CE8B' font-family='Georgia'>M</text></svg>" />
      </head>
      <body className="min-h-screen bg-forest font-sans text-cream antialiased overflow-x-hidden">
        <DemoProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </DemoProvider>
      </body>
    </html>
  );
}
