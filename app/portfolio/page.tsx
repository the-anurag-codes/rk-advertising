import type { Metadata } from "next";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { FloralAccent } from "@/components/FloralAccent";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Browse our work — flex banners, vinyl wraps, glow sign boards, brochures, visiting cards, and event signage printed for clients across Noida and Delhi NCR.",
};

export default function PortfolioPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-brand relative overflow-hidden">
        <FloralAccent
          className="absolute -bottom-12 -left-12"
          size={300}
          opacity={0.06}
          flip
        />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent mb-3">
            Our Work
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brand-foreground">
            Portfolio
          </h1>
          <p className="text-brand-foreground/55 mt-4 max-w-xl mx-auto text-lg">
            Real prints for real businesses across Noida, Delhi, and NCR.
            Click any project to see it up close.
          </p>
        </div>
      </section>

      {/* Filterable gallery */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <PortfolioGrid />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="font-serif text-2xl font-bold text-brand mb-3">
            Want your project here?
          </h2>
          <p className="text-brand/55 mb-6">
            Share your idea and we&apos;ll make it happen — with a print that
            speaks for itself.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-7 py-3.5 rounded-xl hover:bg-accent-light transition-colors shadow-gold"
          >
            Get a Free Quote <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
