import Link from "next/link";

export default function Logo({ compact = false, dark = false }: { compact?: boolean; dark?: boolean }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Mr Cannabis home">
      <span className="relative grid h-9 w-9 place-items-center rounded-lg bg-ink font-display text-[15px] font-bold text-white" aria-hidden>
        M<span className="absolute right-1.5 bottom-1.5 h-1.5 w-1.5 rounded-full bg-brass2" />
      </span>
      <span className="leading-none">
        <span className={`block font-display font-bold tracking-tight ${dark ? "text-white" : "text-ink"} ${compact ? "text-[16px]" : "text-[17px]"}`}>MR CANNABIS</span>
        <span className={`mt-1 block font-mono text-[9px] font-medium tracking-[0.22em] uppercase ${dark ? "text-white/60" : "text-brass"}`}>Members Club · Cape Town</span>
      </span>
    </Link>
  );
}
