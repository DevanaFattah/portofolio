"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import Link from "next/link";
import { FadeIn } from "@/components/shared/FadeIn";
import { cn } from "@/lib/utils";

interface Project {
  title: string;
  description: string;
  features: string[];
  tags: string[];
  href: string;
  githubHref?: string;
  status: "shipped" | "wip" | "archived";
  highlight?: boolean;
}

const PROJECTS: Project[] = [
  {
    title: "E-Report Singapore Piaget Academy",
    description:
      "Platform manajemen laporan nilai siswa digital (dasbor frontend) terintegrasi untuk kurikulum sekolah internasional Singapore Piaget Academy dalam mengelola data akademik, penilaian, dan distribusi rapor.",
    features: [
      "Antarmuka dasbor responsif berbasis Next.js 16 dan Tailwind CSS dengan template TailAdmin.",
      "Visualisasi data real-time bagi admin dan guru untuk memantau perkembangan akademik siswa.",
      "Input dan kalkulasi nilai rapor digital yang mendukung komponen penilaian kurikulum sekolah.",
      "Sistem penilaian adaptif berbasis standar kurikulum internasional.",
      "Otomatisasi rekapitulasi data akademik dan nilai performa siswa per semester.",
      "Penerbitan dokumen E-Report digital resmi yang aman dan terformat presisi."
    ],
    tags: ["Next.js 16", "Tailwind CSS", "TailAdmin", "TypeScript", "Collaboration", "REST Api"],
    href: "#",
    githubHref: "https://github.com/SamuelDwiS/E-Report-Singapore-Piagiet-Academic-School-Frontend",
    status: "shipped",
  },
  {
    title: "Inventory Syncronist",
    description:
      "Sistem manajemen inventori berbasis event-driven untuk beberapa cabang yang menyinkronkan stok secara real-time ke database lokal dan offline store bahkan marketplace.",
    features: [
      "Atomic Stock Reduction via Redis DECRBY untuk mencegah race condition.",
      "Real-time Dashboard Broadcast menggunakan Laravel Reverb (WebSockets).",
      "Multi-Platform background job queue syncing dengan RabbitMQ broker.",
      "Idempotency Key validation guna mencegah pemotongan stok ganda."
    ],
    tags: ["Laravel Octane", "Redis", "RabbitMQ", "MySQL", "Next.js", "WebSocket"],
    href: "#",
    githubHref: "https://github.com/DevanaFattah/inventory-syncronist",
    status: "shipped",
    highlight: true,
  },
  {
    title: "POS Manajemen Kasir",
    description:
      "Sistem Point of Sale (POS) dan manajemen toko franchise Hybrid Monolith berbasis Laravel & Alpine.js dengan dukungan dinamis untuk multi-toko.",
    features: [
      "Dynamic Theming & Branding System untuk re-branding nama, logo, dan tema warna real-time.",
      "Role-Based Access Control (RBAC) dengan 3 role: Superadmin, Owner, dan Kasir.",
      "Integrasi Payment Gateway Midtrans Snap untuk pembayaran digital nontunai (QRIS & VA).",
      "Cetak & Preview Struk (PDF Engine) mendukung layout kasir Thermal 80mm & Invoice A4."
    ],
    tags: ["Laravel 11", "Alpine.js", "Midtrans API", "DomPDF", "Tailwind CSS", "MySQL"],
    href: "#",
    githubHref: "https://github.com/DevanaFattah/-cashier-management",
    status: "shipped",
  },
  {
    title: "Running Event Register",
    description:
      "Platform manajemen event dan pendaftaran lomba lari terintegrasi.",
    features: [
      "Sistem pembuatan BIB Number (nomor dada pelari) otomatis berbasis kategori jarak.",
      "Manajemen kuota peserta event dengan validasi ketat di sisi server.",
      "Portal admin untuk kontrol status pengambilan BIB fisik peserta."
    ],
    tags: ["Laravel 12", "Livewire", "Volt", "Flux UI", "Pest PHP"],
    href: "#",
    githubHref: "https://github.com",
    status: "shipped",
  },
  {
    title: "FitAI",
    description:
      "Aplikasi asisten kebugaran personal berbasis kecerdasan buatan untuk menyusun rencana latihan & nutrisi.",
    features: [
      "Generasi meal plan dan program workout dinamis menggunakan Gemini API.",
      "Antarmuka interaktif yang dipersonalisasi berdasarkan profil fisik pengguna.",
      "Teknologi frontend Next.js 16 terbaru dengan integrasi React 19."
    ],
    tags: ["Next.js 16", "Gemini API", "React 19", "Tailwind CSS", "TypeScript"],
    href: "#",
    githubHref: "https://github.com",
    status: "wip",
  },
];

const STATUS_CONFIG = {
  shipped:  { label: "Shipped",  cls: "bg-success/10 text-success border-success/20" },
  wip:      { label: "In progress", cls: "bg-warning/10 text-warning border-warning/20" },
  archived: { label: "Archived", cls: "bg-muted-foreground/10 text-muted-foreground border-border" },
};

export function Projects() {
  return (
    <section id="projects" className="section-gap border-t border-border/50">
      <div className="container-main">
        {/* Header */}
        <FadeIn>
          <div className="flex flex-col gap-3 mb-12">
            <p className="label-mono">02 — Projects</p>
            <h2
              className="font-semibold text-foreground"
              style={{ fontSize: "var(--text-h2)" }}
            >
              Things I've shipped
            </h2>
            <p className="text-muted-foreground max-w-md">
              Selected work spanning full-stack apps, internal tools, and open-source projects.
            </p>
          </div>
        </FadeIn>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PROJECTS.map((project, i) => (
            <FadeIn key={project.title} delay={i * 0.06}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const status = STATUS_CONFIG[project.status];

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={cn(
        "relative group flex flex-col h-full",
        "bg-surface rounded-[var(--radius-lg)]",
        "border transition-all duration-200 ease-out",
        project.highlight
          ? "border-primary/30 dark:shadow-[0_0_32px_-8px_hsl(var(--primary)/0.15)]"
          : "border-border hover:border-primary/30",
        "p-6"
      )}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={cn(
              "inline-flex items-center px-2 py-0.5 text-xs font-mono font-medium",
              "rounded-full border",
              status.cls
            )}
          >
            {status.label}
          </span>
          {project.highlight && (
            <span className="inline-flex items-center px-2 py-0.5 text-xs font-mono font-medium rounded-full border border-primary/30 bg-primary/10 text-primary">
              Featured
            </span>
          )}
        </div>

        {/* Links */}
        <div className="flex items-center gap-1 flex-shrink-0">
          {project.githubHref && (
            <Link
              href={project.githubHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub repository"
              className={cn(
                "size-7 inline-flex items-center justify-center",
                "rounded-[var(--radius-sm)] text-muted-foreground",
                "hover:text-foreground hover:bg-surface-hover",
                "transition-all duration-150"
              )}
            >
              <Github className="size-3.5" strokeWidth={1.75} />
            </Link>
          )}
          <Link
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Live demo"
            className={cn(
              "size-7 inline-flex items-center justify-center",
              "rounded-[var(--radius-sm)] text-muted-foreground",
              "hover:text-foreground hover:bg-surface-hover",
              "transition-all duration-150"
            )}
          >
            <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
          </Link>
        </div>
      </div>

      {/* Title */}
      <h3
        className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-150"
        style={{ fontSize: "var(--text-h3)" }}
      >
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
        {project.description}
      </p>

      {/* Features Highlight */}
      <ul className="space-y-1.5 mb-6 flex-1">
        {project.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
            <span className="text-primary select-none font-bold">▪</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-border/50">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 text-xs font-mono text-muted-foreground bg-surface-hover rounded-[var(--radius-sm)]"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
