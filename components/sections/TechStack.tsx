import { FadeIn } from "@/components/shared/FadeIn";
import { cn } from "@/lib/utils";
import * as si from "simple-icons";

interface TechItem {
  name: string;
  slug: string; // simple-icons slug
  category: string;
  color: string;
}

const TECH_STACK: TechItem[] = [
  // Languages
  { name: "TypeScript",   slug: "typescript",   category: "lang",     color: "#3178C6" },
  { name: "JavaScript",   slug: "javascript",   category: "lang",     color: "#F7DF1E" },
  { name: "PHP",          slug: "php",          category: "lang",     color: "#777BB4" },
  // Frontend
  { name: "React",        slug: "react",        category: "frontend", color: "#61DAFB" },
  { name: "Next.js",      slug: "nextdotjs",    category: "frontend", color: "#000000" },
  { name: "Tailwind CSS", slug: "tailwindcss",  category: "frontend", color: "#06B6D4" },
  // Backend
  { name: "Laravel",      slug: "laravel",      category: "backend",  color: "#FF2D20" },
  { name: "MySQL",   slug: "mysql",   category: "backend",  color: "#4169E1" },
  // DevOps / Tools
  { name: "Git",          slug: "git",          category: "devops",   color: "#F05032" },
  { name: "GitHub",       slug: "github",       category: "devops",   color: "#181717" },
];

const CATEGORY_LABELS: Record<string, string> = {
  lang:     "Languages",
  frontend: "Frontend",
  backend:  "Backend",
  devops:   "DevOps & Tools",
};

export function TechStack() {
  const grouped = TECH_STACK.reduce<Record<string, TechItem[]>>(
    (acc, tech) => {
      (acc[tech.category] ??= []).push(tech);
      return acc;
    },
    {}
  );

  return (
    <section id="stack" className="section-gap border-t border-border/50">
      <div className="container-main">
        {/* Section header */}
        <FadeIn>
          <div className="flex flex-col gap-3 mb-12">
            <p className="label-mono">01 — Stack</p>
            <h2
              className="font-semibold text-foreground"
              style={{ fontSize: "var(--text-h2)" }}
            >
              Tools I work with
            </h2>
            <p className="text-muted-foreground max-w-md">
              Technologies I reach for day-to-day to ship production-quality software.
            </p>
          </div>
        </FadeIn>

        {/* Tech groups */}
        <div className="space-y-10">
          {Object.entries(grouped).map(([category, techs], groupIdx) => (
            <FadeIn key={category} delay={groupIdx * 0.08}>
              <div>
                <p className="label-mono mb-4 text-muted-foreground/70">
                  {CATEGORY_LABELS[category]}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {techs.map((tech) => (
                    <TechBadge key={tech.name} {...tech} />
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechBadge({ name, slug, color }: TechItem) {
  // Map special slug cases to their SimpleIcons exports
  const customIconKeys: Record<string, keyof typeof si> = {
    nextdotjs: "siNextdotjs",
    nodedotjs: "siNodedotjs",
    tailwindcss: "siTailwindcss",
    postgresql: "siPostgresql",
  };

  const key = (customIconKeys[slug] || `si${slug.charAt(0).toUpperCase()}${slug.slice(1)}`) as keyof typeof si;
  const iconData = si[key] as si.SimpleIcon | undefined;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1.5",
        "font-mono text-sm font-medium",
        "rounded-[var(--radius-sm)]",
        "bg-surface border border-border",
        "text-foreground",
        "transition-all duration-150 ease-out",
        "hover:border-[color:var(--accent)] hover:bg-surface-hover hover:-translate-y-px",
        "cursor-default select-none group"
      )}
      style={{ "--accent": color } as React.CSSProperties}
    >
      {iconData ? (
        <svg
          role="img"
          viewBox="0 0 24 24"
          className="size-4 fill-current transition-colors duration-150 group-hover:text-[var(--accent)]"
        >
          <path d={iconData.path} />
        </svg>
      ) : (
        <span
          className="size-1.5 rounded-full flex-shrink-0"
          style={{ backgroundColor: color }}
        />
      )}
      {name}
    </span>
  );
}
