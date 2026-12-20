import { cn } from "@/lib/utils";

/** Símbolo da marca: um "O" em anel fino com um brilho de lente. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={cn("size-9", className)}>
      <circle cx="24" cy="24" r="22.5" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <ellipse cx="24" cy="24" rx="9.5" ry="15" stroke="currentColor" strokeWidth="1.6" />
      <path d="M24 3v6M24 39v6M3 24h6M39 24h6" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <path
        d="M24 19.5l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark className="text-gold" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] font-medium tracking-[0.22em]">ORVÉLIS</span>
        <span className="mt-1 text-[0.5625rem] font-medium tracking-[0.52em] text-gold">STUDIO</span>
      </span>
    </span>
  );
}
