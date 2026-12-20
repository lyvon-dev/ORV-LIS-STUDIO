import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { LogoMark } from "./Logo";

interface SmartImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  focus?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

/** Fotografia com dimensões reservadas e um substituto elegante caso não carregue. */
export function SmartImage({
  src,
  alt,
  width,
  height,
  focus = "center",
  priority = false,
  sizes,
  className,
}: SmartImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex flex-col items-center justify-center gap-3 bg-secondary text-muted-foreground",
          className,
        )}
      >
        <LogoMark className="size-10 text-gold" />
        <span className="eyebrow">ORVÉLIS</span>
      </div>
    );
  }

  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      onError={() => setFailed(true)}
      style={{ objectPosition: focus }}
      className={cn("object-cover", className)}
    />
  );
}
