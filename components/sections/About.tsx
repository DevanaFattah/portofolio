import { FadeIn } from "@/components/shared/FadeIn";
import { Code2, Server, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

const TRAITS = [
  {
    icon: Code2,
    title: "Clean code first",
    description:
      "I write code that the next developer (or future me) can read without a decoder ring. Consistency over cleverness.",
  },
  {
    icon: Server,
    title: "Full-stack comfort zone",
    description:
      "Equally at home in a Laravel API layer as in a Next.js app. I care about the whole product, not just my slice.",
  },
  {
    icon: Layers,
    title: "Systems thinker",
    description:
      "I ask 'why' before 'how'. Building with scale and maintainability in mind from day one.",
  },
];

export function About() {
  return (
    <section id="about" className="section-gap border-t border-border/50">
      <div className="container-main">
        {/* Header */}
        <FadeIn>
          <p className="label-mono mb-3">04 — About</p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — narrative */}
          <div className="space-y-6">
            <FadeIn delay={0.05}>
              <h2
                className="font-semibold text-foreground"
                style={{ fontSize: "var(--text-h2)" }}
              >
                I build software for
                <br />
                <span className="gradient-text">real problems.</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Halo — Saya <strong className="text-foreground font-medium">Devana</strong>, lulusan dari SMK Negeri 2 Surakarta yang memiliki minat besar untuk berkarir dan berkembang di industri teknologi.
                </p>
                <p>
                  Saya sangat suka mempelajari hal-hal baru, mudah beradaptasi dengan lingkungan baru, serta memiliki pengalaman kerja dan pengembangan proyek yang membutuhkan ketelitian, ketepatan, komunikasi, dan kolaborasi tim yang solid.
                </p>
              </div>
            </FadeIn>

            {/* Education */}
            <FadeIn delay={0.15}>
              <div className="pt-4 border-t border-border/50 space-y-4">
                <p className="label-mono">Education</p>
                
                {/* S1 */}
                <div className="flex items-start gap-3">
                  <div className="size-8 rounded-[var(--radius-sm)] bg-surface-hover border border-border flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-mono font-bold text-muted-foreground">S1</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">
                      Tiga Serangkai University
                    </p>
                    <p className="text-muted-foreground text-xs">
                      S1 Informatika · 2024 – Sekarang
                    </p>
                  </div>
                </div>

                {/* SMK */}
                <div className="flex items-start gap-3">
                  <div className="size-8 rounded-[var(--radius-sm)] bg-surface-hover border border-border flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-mono font-bold text-muted-foreground">SMK</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">
                      SMK Negeri 2 Surakarta
                    </p>
                    <p className="text-muted-foreground text-xs">
                      Rekayasa Perangkat Lunak · 2020 – 2023
                    </p>
                  </div>
                </div>

                {/* SMP */}
                <div className="flex items-start gap-3">
                  <div className="size-8 rounded-[var(--radius-sm)] bg-surface-hover border border-border flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-mono font-bold text-muted-foreground">SMP</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">
                      SMP Negeri 3 Surakarta
                    </p>
                    <p className="text-muted-foreground text-xs">
                      2017 – 2020
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right — trait cards */}
          <div className="space-y-4">
            {TRAITS.map((trait, i) => {
              const Icon = trait.icon;
              return (
                <FadeIn key={trait.title} delay={0.08 + i * 0.08} direction="left">
                  <div className="card-base p-5 flex gap-4">
                    <div
                      className={cn(
                        "size-9 rounded-[var(--radius-md)] flex-shrink-0 mt-0.5",
                        "flex items-center justify-center",
                        "bg-primary/10 border border-primary/20"
                      )}
                    >
                      <Icon className="size-4 text-primary" strokeWidth={1.75} />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm mb-1">
                        {trait.title}
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {trait.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
