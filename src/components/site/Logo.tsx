import mark from "@/assets/orvelis-mark.webp";
import { cn } from "@/lib/utils";

/** Símbolo da marca: monograma dourado "O" e "V" entrelaçados (arte enviada pela proprietária). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src={mark}
      alt=""
      aria-hidden="true"
      width={192}
      height={192}
      decoding="async"
      className={cn("size-11 shrink-0 object-contain", className)}
    />
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] font-medium tracking-[0.22em]">ORVÉLIS</span>
        <span className="mt-1 text-[0.5625rem] font-medium tracking-[0.52em] text-gold">STUDIO</span>
      </span>
    </span>
  );
}
