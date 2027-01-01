"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, BUSINESS_INFO } from "@/data/business";
import { SpectrumLogo } from "@/components/layout/SpectrumLogo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-colors duration-300 before:block before:h-1 before:bg-[linear-gradient(90deg,#00aeef_0_25%,#d6147a_0_50%,#ffc61a_0_75%,#171717_0)]",
        scrolled
          ? "bg-paper border-b border-border/90 shadow-xs"
          : "bg-pure border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 sm:h-20 max-w-[1360px] items-center justify-between px-4 sm:px-5 md:px-10 lg:px-14">
        <Link
          href="/"
          className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-print-cyan rounded-sm shrink-0"
          aria-label="Spectrum Imaging — The Digital Pre-Press House — Home"
        >
          <SpectrumLogo variant="dark" className="h-11 sm:h-14 w-auto" />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group relative whitespace-nowrap font-sans text-xs font-semibold tracking-[0.14em] uppercase transition-colors py-1",
                  isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                )}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-link"
                    aria-hidden="true"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 34 }
                    }
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-cmyk-magenta"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 scale-x-0 origin-left bg-cmyk-cyan transition-transform duration-200 group-hover:scale-x-100"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button asChild size="sm">
            <Link href="/contact">
              Get a Quote <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {/* Mobile & Tablet Portrait Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full border border-border bg-pure text-ink cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile & Tablet Portrait Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: "easeOut" }}
            className="overflow-hidden border-t border-border bg-paper lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col px-5 py-6 space-y-1">
              {NAV_LINKS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between py-3.5 font-display text-lg font-bold tracking-tight border-b border-border/60",
                      isActive ? "text-print-red" : "text-ink"
                    )}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                  </Link>
                );
              })}

              <div className="pt-5 space-y-3">
                <p className="text-xs font-medium tracking-wider uppercase text-ink-muted">
                  {BUSINESS_INFO.location.displayFull}
                </p>
                <Button asChild className="w-full">
                  <Link href="/contact" onClick={() => setMobileOpen(false)}>
                    Get a Quote
                  </Link>
                </Button>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
