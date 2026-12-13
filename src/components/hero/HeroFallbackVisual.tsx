import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface HeroFallbackVisualProps {
  className?: string;
}

export function HeroFallbackVisual({ className }: HeroFallbackVisualProps) {
  return (
    <div className={cn("relative w-full h-full flex items-center justify-center", className)}>
      <Image
        src="/assets/hero/hero-fallback.webp"
        alt="Floating Spectrum Imaging Solutions printed products including an open Print Red packaging box, spiral-bound lookbook catalogue, hardcover edition, tri-fold brochures, leaflets, and business cards"
        width={1600}
        height={1200}
        priority
        sizes="(min-width: 1024px) 58vw, 100vw"
        className="w-full h-full object-contain select-none pointer-events-none"
      />
    </div>
  );
}
