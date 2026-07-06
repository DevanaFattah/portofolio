"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#stack",      label: "Stack" },
  { href: "#projects",   label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#about",      label: "About" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50",
          "transition-all duration-200 ease-out",
          scrolled
            ? "bg-background/80 backdrop-blur-md border-b border-border/60"
            : "bg-transparent"
        )}
      >
        <nav className="container-main flex items-center justify-between h-16">
          {/* Logo (invisible on desktop to hide it, but occupies same space to prevent layout shifting) */}
          <Link
            href="/"
            className={cn(
              "font-semibold text-foreground tracking-tight select-none",
              "focus-visible:outline-none focus-visible:ring-2",
              "focus-visible:ring-[hsl(var(--ring)/0.6)] rounded-[var(--radius-sm)]",
              "md:invisible" // Invisible on desktop to hide but keep layout space
            )}
          >
            devana<span className="text-primary">.</span>dev
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "px-3 py-1.5 text-sm font-medium",
                    "text-muted-foreground hover:text-foreground",
                    "rounded-[var(--radius-md)] hover:bg-surface-hover",
                    "transition-all duration-150 ease-out",
                    "focus-visible:outline-none focus-visible:ring-2",
                    "focus-visible:ring-[hsl(var(--ring)/0.6)]"
                  )}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="#contact" className="hidden md:block">
              <Button size="sm" variant="primary">
                Contact
              </Button>
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className={cn(
                "md:hidden size-9 inline-flex items-center justify-center",
                "rounded-[var(--radius-md)] text-muted-foreground hover:text-foreground",
                "hover:bg-surface-hover border border-transparent hover:border-border",
                "transition-all duration-150"
              )}
            >
              {menuOpen ? (
                <X className="size-4" strokeWidth={1.75} />
              ) : (
                <Menu className="size-4" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className={cn(
            "fixed inset-x-0 top-16 z-40 md:hidden",
            "bg-background/95 backdrop-blur-md border-b border-border",
            "px-6 py-4 flex flex-col gap-1"
          )}
        >
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={cn(
                "py-2.5 px-3 text-sm font-medium rounded-[var(--radius-md)]",
                "text-muted-foreground hover:text-foreground hover:bg-surface-hover",
                "transition-all duration-150"
              )}
            >
              {label}
            </Link>
          ))}
          <div className="pt-2 border-t border-border mt-2">
            <Link href="#contact" onClick={() => setMenuOpen(false)}>
              <Button size="sm" variant="primary" className="w-full">
                Contact
              </Button>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
