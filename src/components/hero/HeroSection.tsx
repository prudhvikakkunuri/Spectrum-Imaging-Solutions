"use client";

import React, { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Box, Image as ImageIcon } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { Button } from "@/components/ui/button";
import { HeroFallbackVisual } from "@/components/hero/HeroFallbackVisual";
import { HeroCanvasLoader } from "@/components/hero/HeroCanvasLoader";
import { isWebGLAvailable, prefersReducedMotion } from "@/lib/webgl";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface HeroCapabilities {
  webglSupported: boolean;
  reducedMotion: boolean;
  tabletOrDesktop: boolean;
}

const SERVER_CAPS: HeroCapabilities = {
  webglSupported: false,
  reducedMotion: false,
  tabletOrDesktop: false,
};

let cachedClientCaps: HeroCapabilities | null = null;

function getClientCaps(): HeroCapabilities {
  if (!cachedClientCaps) {
    cachedClientCaps = {
      webglSupported: isWebGLAvailable(),
      reducedMotion: prefersReducedMotion(),
      tabletOrDesktop: window.innerWidth >= 768,
    };
  }
  return cachedClientCaps;
}

function getServerCaps(): HeroCapabilities {
  return SERVER_CAPS;
}

function subscribeCaps(callback: () => void) {
  const onChange = () => {
    cachedClientCaps = {
      webglSupported: isWebGLAvailable(),
      reducedMotion: prefersReducedMotion(),
      tabletOrDesktop: window.innerWidth >= 768,
    };
    callback();
  };
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  window.addEventListener("resize", onChange);
  return () => {
    mq.removeEventListener("change", onChange);
    window.removeEventListener("resize", onChange);
  };
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const caps = useSyncExternalStore(subscribeCaps, getClientCaps, getServerCaps);
  const [override3D, setOverride3D] = useState<boolean | null>(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);

  const enable3D =
    override3D ?? (caps.webglSupported && !caps.reducedMotion && caps.tabletOrDesktop);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        clearProps: "transform",
      });

      if (stageRef.current && sectionRef.current) {
        gsap.to(stageRef.current, {
          yPercent: 7,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  const show3DCanvas = enable3D && caps.webglSupported && !sceneFailed;

  return (
    <section
      ref={sectionRef}
      aria-label="Hero — Spectrum Imaging Solutions"
      className="relative overflow-hidden bg-pure border-b border-border/70"
    >
      {/* Subtle CMYK editorial grid corner markers */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-x-0 top-0 mx-auto max-w-[1360px] h-full px-5 md:px-10 lg:px-14"
      >
        <div className="h-full border-x border-border/35" />
      </div>

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-5 md:px-10 lg:px-14 pt-6 pb-12 sm:pt-10 sm:pb-14 md:pt-14 md:pb-20 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-5 z-10 space-y-5 sm:space-y-7 min-w-0">
            <div className="hero-stagger inline-flex max-w-full items-center gap-2.5 sm:gap-3 rounded-2xl sm:rounded-full border border-border bg-paper px-3 sm:px-3.5 py-1.5">
              <span className="inline-flex items-center gap-1 shrink-0" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-print-cyan" />
                <span className="h-2 w-2 rounded-full bg-print-red" />
                <span className="h-2 w-2 rounded-full bg-print-yellow" />
                <span className="h-2 w-2 rounded-full bg-print-green" />
              </span>
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] sm:tracking-[0.18em] uppercase text-ink-secondary leading-snug">
                {BUSINESS_INFO.location.displayShort} &middot; {BUSINESS_INFO.concept}
              </span>
            </div>

            <h1 className="hero-stagger font-display text-[clamp(2.4rem,11vw,5.45rem)] sm:text-[clamp(2.85rem,6.3vw,5.45rem)] font-extrabold tracking-[-0.035em] leading-[0.94] text-ink">
              <span className="block">{BUSINESS_INFO.hero.headlineLines[0]}</span>
              <span className="block text-print-red">{BUSINESS_INFO.hero.headlineLines[1]}</span>
              <span className="block">{BUSINESS_INFO.hero.headlineLines[2]}</span>
            </h1>

            <p className="hero-stagger text-sm sm:text-base md:text-lg leading-relaxed text-ink-secondary max-w-[44ch]">
              {BUSINESS_INFO.hero.supportingText}
            </p>

            <div className="hero-stagger flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 pt-1">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href={BUSINESS_INFO.hero.primaryCta.href}>
                  {BUSINESS_INFO.hero.primaryCta.label}
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
                <Link href={BUSINESS_INFO.hero.secondaryCta.href}>
                  {BUSINESS_INFO.hero.secondaryCta.label}
                </Link>
              </Button>
            </div>

            <div className="hero-stagger pt-3 sm:pt-4 border-t border-border/80">
              <p className="font-sans text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] sm:tracking-[0.2em] uppercase text-ink-muted leading-relaxed">
                {BUSINESS_INFO.hero.serviceDescriptor}
              </p>
            </div>
          </div>

          {/* Floating 3D / WebP Product Stage */}
          <div className="lg:col-span-7 relative">
            <div
              ref={stageRef}
              className="relative aspect-[4/3] w-full max-w-[780px] mx-auto bg-pure"
            >
              {/* Static WebP Fallback (Always rendered immediately for zero-CLS LCP & graceful fallback) */}
              <div
                className={cn(
                  "absolute inset-0 transition-opacity duration-500",
                  show3DCanvas && sceneReady ? "opacity-0 pointer-events-none" : "opacity-100"
                )}
              >
                <HeroFallbackVisual />
              </div>

              {/* Interactive 3D GLB Canvas Layer */}
              {show3DCanvas ? (
                <div
                  aria-label="Interactive 3D composition of floating Spectrum printed products"
                  className={cn(
                    "absolute inset-0 transition-opacity duration-700",
                    sceneReady ? "opacity-100" : "opacity-0"
                  )}
                >
                  <HeroCanvasLoader
                    reducedMotion={caps.reducedMotion}
                    onReady={() => setSceneReady(true)}
                    onError={() => setSceneFailed(true)}
                  />
                </div>
              ) : null}
            </div>

            {/* Subtle View Mode Toggle (only shown if WebGL is supported) */}
            {caps.webglSupported && !sceneFailed ? (
              <div className="mt-2 flex items-center justify-center lg:justify-end">
                <button
                  type="button"
                  onClick={() => {
                    if (enable3D) {
                      setOverride3D(false);
                      setSceneReady(false);
                    } else {
                      setOverride3D(true);
                    }
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-paper/90 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-ink-secondary transition-colors hover:border-ink hover:text-ink cursor-pointer"
                >
                  {show3DCanvas ? (
                    <>
                      <ImageIcon className="h-3.5 w-3.5 text-print-cyan" aria-hidden="true" />
                      <span>Switch to Studio Photo</span>
                    </>
                  ) : (
                    <>
                      <Box className="h-3.5 w-3.5 text-print-red" aria-hidden="true" />
                      <span>Explore Interactive 3D</span>
                    </>
                  )}
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
