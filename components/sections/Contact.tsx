import { FadeIn } from "@/components/shared/FadeIn";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, FileDown } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/DevanaFattah",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/afrenov",
    icon: Linkedin,
  },
];

export function Contact() {
  return (
    <footer id="contact" className="border-t border-border/50">
      {/* Contact CTA block */}
      <div className="section-gap">
        <div className="container-main">
          <FadeIn>
            <div className="max-w-xl">
              <p className="label-mono mb-4">05 — Contact</p>
              <h2
                className="font-semibold text-foreground mb-4"
                style={{ fontSize: "var(--text-h2)" }}
              >
                Let's work together.
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Open to full-time roles, freelance contracts, and interesting collaborations.
                If you have something in mind, drop me a line — I read every email.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link href="mailto:dafrenov@gmail.com">
                  <Button size="lg" variant="primary" className="gap-2 glow-primary">
                    <Mail className="size-4" strokeWidth={1.75} />
                    dafrenov@gmail.com
                  </Button>
                </Link>
                <Link href="https://wa.me/6289503106584" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="secondary" className="gap-2">
                    {/* Menggunakan format wa.me resmi */}
                    <span>💬 WhatsApp: 0895-0310-6584</span>
                  </Button>
                </Link>
                <Link href="/CV Devana Fattah (1).pdf" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="secondary" className="gap-2">
                    <FileDown className="size-4" strokeWidth={1.75} />
                    Resume
                  </Button>
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Footer bar */}
      <div className="border-t border-border/50 py-6">
        <div className="container-main flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className="text-xs text-muted-foreground font-mono">
            © {new Date().getFullYear()} Devana Fattah Afrenov. Crafted with Next.js & lots of ☕
          </p>

          {/* Social links */}
          <div className="flex items-center gap-1">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={cn(
                  "size-8 inline-flex items-center justify-center",
                  "rounded-[var(--radius-md)] text-muted-foreground",
                  "hover:text-foreground hover:bg-surface-hover",
                  "border border-transparent hover:border-border",
                  "transition-all duration-150"
                )}
              >
                <Icon className="size-3.5" strokeWidth={1.75} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
