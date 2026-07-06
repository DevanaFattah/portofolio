"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, Zap } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative min-h-dvh flex items-center overflow-hidden">
      {/* Ambient background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Top-right violet orb */}
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />
        {/* Bottom-left subtle orb */}
        <div className="absolute -bottom-48 -left-32 w-[500px] h-[400px] rounded-full bg-primary/4 blur-[100px]" />
        {/* Subtle grid lines */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--border)) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)
            `,
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="container-main relative z-10 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 mb-8">
              <span
                className={cn(
                  "inline-flex items-center gap-2 px-3 py-1.5",
                  "text-xs font-medium font-mono tracking-wide",
                  "rounded-full border border-success/30",
                  "bg-success/8 text-success"
                )}
              >
                <span className="relative flex size-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-60" />
                  <span className="relative inline-flex rounded-full size-2 bg-success" />
                </span>
                Open to work
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="size-3" strokeWidth={1.5} />
                Surakarta, Indonesia
              </span>
            </div>
          </motion.div>

          {/* Main heading */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
          >
            <h1
              className="font-bold tracking-tight mb-6 text-foreground"
              style={{ fontSize: "var(--text-display)", lineHeight: 1.1 }}
            >
              Building products{" "}
              <span className="gradient-text">people actually</span>
              <br />
              want to use.
            </h1>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
            className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-xl"
          >
            Software Engineer focused on full-stack web development. I turn
            complex requirements into clean, scalable systems — fast.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: "easeOut" }}
            className="flex flex-wrap items-center gap-3"
          >
            <Link href="#projects">
              <Button size="lg" variant="primary" className="group glow-primary">
                View Projects
                <ArrowRight
                  className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Button>
            </Link>
            <Link href="#contact">
              <Button size="lg" variant="secondary">
                Get in Touch
              </Button>
            </Link>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="mt-16 pt-8 border-t border-border flex flex-wrap gap-8"
          >
            {[
              { value: "6+",    label: "Months experience" },
              { value: "5+",   label: "Projects shipped" },
              { value: "∞",     label: "Coffee consumed" },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col gap-0.5">
                <span
                  className="font-bold text-foreground"
                  style={{ fontSize: "var(--text-h2)" }}
                >
                  {value}
                </span>
                <span className="text-sm text-muted-foreground">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="label-mono text-[10px]">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-border to-transparent"
        />
      </motion.div>
    </section>
  );
}
