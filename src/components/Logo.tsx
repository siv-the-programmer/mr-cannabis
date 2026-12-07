import Link from "next/link";
import { Leaf } from "lucide-react";

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="Mr Cannabis home">
      <span className="relative grid h-10 w-10 place-items-center rounded-full border border-sage/50 bg-emerald2/40">
        <Leaf className="h-5 w-5 text-sage" aria-hidden />
        <span className="absolute inset-0 rounded-full border border-sage/20 scale-110" aria-hidden />
      </span>
      <span className="leading-none">
        <span className={`block font-serif font-bold tracking-wide text-cream ${compact ? "text-lg" : "text-xl"}`}>MR CANNABIS</span>
        <span className="block text-[10px] tracking-[0.28em] uppercase text-sage mt-1">Members Club · Cape Town</span>
      </span>
    </Link>
  );
}
