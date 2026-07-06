import { FadeIn } from "@/components/shared/FadeIn";
import { cn } from "@/lib/utils";

interface Job {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  bullets: string[];
  tags: string[];
}

const EXPERIENCE: Job[] = [
  {
    company: "Jojo Solo Coffee",
    role: "Barista",
    period: "Okt 2024 — Sekarang",
    location: "Surakarta, ID",
    current: true,
    bullets: [
      "Meracik dan menyajikan berbagai minuman berbasis kopi serta non-kopi dengan standar kualitas tinggi secara konsisten.",
      "Memantau dan mengelola ketersediaan stok bahan baku harian (biji kopi, susu, sirup) di area kerja.",
      "Menjaga kebersihan dan higienitas area bar serta peralatan penyeduhan sesuai dengan standar operasional prosedur (SOP).",
    ],
    tags: ["Espresso Brew", "Inventory Management", "Quality Control"],
  },
  {
    company: "PT. Janettra Jaya Abadi",
    role: "Crew Cooking Dimsum",
    period: "Okt 2023 — Sep 2024",
    location: "Surakarta, ID",
    bullets: [
      "Bertanggung jawab dalam memastikan ketersediaan stok bahan baku pembuatan Dimsum seperti adonan, kulit, dan topping.",
      "Membuat hidangan Dimsum secara konsisten sesuai pesanan pelanggan.",
      "Mengelola produksi adonan ayam secara mandiri jika terdapat kebutuhan mendesak.",
      "Mempersiapkan bahan-bahan mentah terkait operasional produksi (Cook Preparation).",
      "Membantu proses steaming (pengukusan) hidangan ketika terjadi lonjakan pesanan."
    ],
    tags: ["Food Production", "Inventory Control", "Cook Preparation", "Steamer Operation"],
  },
  {
    company: "PT. Tebar Digital Kreasi",
    role: "Junior Web Developer",
    period: "Apr 2022 — Sep 2022",
    location: "Surakarta, ID",
    bullets: [
      "Mengembangkan sistem REST API Rekam Medis Rumah Sakit terintegrasi untuk mempercepat dan mempermudah pencatatan alur pelayanan medis dari sisi dokter, apoteker, laboratorium, dan radiologi.",
      "Merancang arsitektur web backend REST API menggunakan Laravel 9 framework.",
      "Berkolaborasi aktif dengan tim pengembang internal untuk koordinasi integrasi sistem.",
      "Melakukan pengujian fungsionalitas response REST API secara intensif menggunakan Postman.",
      "Menjalankan proses Bug Testing baik secara manual maupun otomatis (Automated Testing)."
    ],
    tags: ["Laravel 9", "REST API", "Postman", "MySQL", "Software Testing"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="section-gap border-t border-border/50">
      <div className="container-main">
        {/* Header */}
        <FadeIn>
          <div className="flex flex-col gap-3 mb-12">
            <p className="label-mono">03 — Experience</p>
            <h2
              className="font-semibold text-foreground"
              style={{ fontSize: "var(--text-h2)" }}
            >
              Where I've worked
            </h2>
          </div>
        </FadeIn>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            aria-hidden
            className="hidden md:block absolute left-0 top-2 bottom-0 w-px bg-gradient-to-b from-border via-border to-transparent"
          />

          <div className="space-y-10">
            {EXPERIENCE.map((job, i) => (
              <FadeIn key={job.company} delay={i * 0.08}>
                <div className="md:pl-10 relative">
                  {/* Timeline dot */}
                  <div
                    aria-hidden
                    className={cn(
                      "hidden md:flex absolute left-0 top-2 -translate-x-1/2",
                      "size-2.5 rounded-full border-2",
                      job.current
                        ? "bg-primary border-primary/40 shadow-[0_0_8px_0_hsl(var(--primary)/0.6)]"
                        : "bg-background border-border"
                    )}
                  />

                  {/* Card */}
                  <div
                    className={cn(
                      "card-base p-6",
                      job.current && "border-primary/20"
                    )}
                  >
                    {/* Header row */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-1">
                      <div>
                        <h3
                          className="font-semibold text-foreground"
                          style={{ fontSize: "var(--text-h3)" }}
                        >
                          {job.role}
                        </h3>
                        <p className="text-primary font-medium text-sm mt-0.5">
                          {job.company}
                        </p>
                      </div>

                      {/* Meta */}
                      <div className="flex flex-col items-start sm:items-end gap-0.5 flex-shrink-0">
                        <span className="text-xs font-mono text-muted-foreground">
                          {job.period}
                        </span>
                        <span className="text-xs text-muted-foreground/70">
                          {job.location}
                        </span>
                        {job.current && (
                          <span className="text-xs font-mono text-success bg-success/10 px-2 py-0.5 rounded-full border border-success/20 mt-1">
                            Current
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Bullets */}
                    <ul className="mt-4 space-y-2">
                      {job.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-3 text-sm text-muted-foreground leading-relaxed"
                        >
                          <span className="text-primary mt-1.5 flex-shrink-0 text-xs">▸</span>
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-border/50">
                      {job.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 text-xs font-mono text-muted-foreground bg-surface-hover rounded-[var(--radius-sm)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
