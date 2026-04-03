"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";
import ThemeToggle from "@/components/ui/ThemeToggle";

const NAV_LINKS = [
  { label: "Home",         href: "/" },
  { label: "About",        href: "/about" },
  { label: "Portfolio",    href: "/portfolio" },
  { label: "Services",     href: "/services" },
  { label: "Blog",         href: "/blog" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact",      href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router   = useRouter();
  const [scrolled, setScrolled]     = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);

  // Handle scroll to change navbar appearance
  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        role="banner"
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "glass border-b border-white/5 shadow-2xl shadow-black/40"
            : "bg-transparent"
        )}
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-lg"
            aria-label="MCODev — Home"
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-brand-600 shadow-lg shadow-brand-900/50 transition-transform duration-200 group-hover:scale-105">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 12L5 4L8 9L11 6L14 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span className="text-lg font-bold tracking-tight text-text-primary">
              MCO<span className="text-brand-400">Dev</span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <ul role="list" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "relative px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
                    isActive(href)
                      ? "text-brand-300 bg-brand-600/10"
                      : "text-text-secondary hover:text-text-primary hover:bg-surface-600/50"
                  )}
                  aria-current={isActive(href) ? "page" : undefined}
                >
                  {label}
                  {isActive(href) && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand-400"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <ThemeToggle />
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push("/contact#contact-form")}
            >
              Quick Enquiry
            </Button>
            <Button
              size="sm"
              onClick={() => router.push("/hire")}
            >
              <span>Hire Me</span>
              <svg className="w-3.5 h-3.5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Button>
          </div>

          {/* Mobile: theme toggle + hamburger */}
          <div className="flex items-center gap-1 lg:hidden">
            <ThemeToggle />
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
            className={cn(
              "relative z-50 flex flex-col justify-center items-center w-10 h-10 rounded-lg",
              "transition-colors duration-200 hover:bg-surface-600/50",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            )}
          >
            <span className="sr-only">{menuOpen ? "Close" : "Open"} menu</span>
            <span
              aria-hidden="true"
              className={cn(
                "block w-5 h-0.5 bg-text-primary rounded-full transition-all duration-300",
                menuOpen ? "rotate-45 translate-y-1" : "-translate-y-1"
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "block w-5 h-0.5 bg-text-primary rounded-full transition-all duration-300",
                menuOpen ? "opacity-0 scale-x-0" : "opacity-100"
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "block w-5 h-0.5 bg-text-primary rounded-full transition-all duration-300",
                menuOpen ? "-rotate-45 -translate-y-1" : "translate-y-1"
              )}
            />
          </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu overlay */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={cn(
          "fixed inset-0 z-40 lg:hidden transition-all duration-300",
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        {/* Backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />

        {/* Panel */}
        <div
          className={cn(
            "absolute top-0 right-0 bottom-0 w-72 glass border-l border-white/5",
            "flex flex-col pt-20 px-6 pb-8 transition-transform duration-300",
            menuOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <nav aria-label="Mobile navigation">
            <ul role="list" className="flex flex-col gap-1">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={cn(
                      "flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                      isActive(href)
                        ? "bg-brand-600/20 text-brand-300 border border-brand-500/20"
                        : "text-text-secondary hover:text-text-primary hover:bg-surface-600/60"
                    )}
                    aria-current={isActive(href) ? "page" : undefined}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto flex flex-col gap-3">
            <Button
              variant="outline"
              size="md"
              className="w-full justify-center"
              onClick={() => router.push("/contact#contact-form")}
            >
              Quick Enquiry
            </Button>
            <Button
              size="md"
              className="w-full justify-center"
              onClick={() => router.push("/hire")}
            >
              Hire Me
              <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
