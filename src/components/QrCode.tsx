"use client";
import { useEffect, useState } from "react";
import QRCode from "qrcode";

/** Renders a real, scannable QR code for the given payload (demo verification codes — see lib/qr.ts). */
export default function QrCode({ value, className = "h-24 w-24", label = "QR code" }: { value: string | null; className?: string; label?: string }) {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    if (!value) { setSrc(null); return; }
    QRCode.toDataURL(value, { width: 560, margin: 1, errorCorrectionLevel: "M", color: { dark: "#141412", light: "#FFFFFF" } })
      .then(url => { if (alive) setSrc(url); })
      .catch(() => { if (alive) setSrc(null); });
    return () => { alive = false; };
  }, [value]);
  if (!src) return <div className={`${className} grid place-items-center rounded-lg bg-black/[0.04] text-[10px] text-muted`} role="img" aria-label={label}>QR unavailable</div>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={label} className={`${className} rounded-lg bg-white`} />;
}
