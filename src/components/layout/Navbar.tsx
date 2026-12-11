"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { StoreSearch } from "./StoreSearch";
import { siteNavCta, siteNavigation } from "@/lib/site";

// O drawer mobile (e o motion que ele usa) fica fora do bundle inicial: ele
// começa fechado, então não precisa estar no primeiro paint. O botão de menu
// continua sendo renderizado normalmente aqui no Navbar.
const MobileNav = dynamic(
  () => import("./MobileNav").then((mod) => mod.MobileNav),
  { ssr: false }
);

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    // Lê a posição já no mount, para recarregar no meio da página funcionar.
    const update = () => setIsScrolled(window.scrollY > 80);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const useSolidStyle = !isHome || isScrolled;
  const navLinks = siteNavigation;

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
          useSolidStyle
            ? "border-b border-border-default bg-white/95 shadow-nav backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        {/* Scrim behind header when transparent, improves legibility over hero */}
        {!useSolidStyle && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[180%] bg-gradient-to-b from-brand-navy/55 via-brand-navy/25 to-transparent"
          />
        )}

        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
          {/* Logo */}
          <Link href="/" aria-label="Stop Shop" className="inline-flex items-center">
            <BrandLogo light={!useSolidStyle} />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  useSolidStyle
                    ? pathname === link.href
                      ? "text-brand-coral"
                      : "text-text-secondary hover:bg-surface-muted hover:text-text-primary"
                    : pathname === link.href
                      ? "text-white"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            ))}

            {/* CTA contornado — sempre ao final do menu */}
            <Link
              href={siteNavCta.href}
              aria-current={pathname === siteNavCta.href ? "page" : undefined}
              className={cn(
                "ml-2 rounded-pill border px-4 py-2 text-sm font-semibold transition-colors",
                useSolidStyle
                  ? "border-brand-coral text-brand-coral hover:bg-brand-coral hover:text-white"
                  : "border-white/70 text-white hover:bg-white hover:text-brand-navy"
              )}
            >
              {siteNavCta.label}
            </Link>
          </div>

          {/* Search — desktop */}
          <StoreSearch
            tone={useSolidStyle ? "solid" : "transparent"}
            className="hidden w-64 lg:block xl:w-72"
          />

          {/* Menu trigger — right side */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-lg transition-colors lg:hidden",
              useSolidStyle
                ? "text-text-primary hover:bg-surface-muted"
                : "text-white hover:bg-white/10"
            )}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
          >
            <Menu className="h-6 w-6" />
          </button>
        </nav>
      </header>

      <MobileNav
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={navLinks}
      />
    </>
  );
}
