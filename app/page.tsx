import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { ServicesGrid } from "@/components/ServicesGrid";
import { WhyUs } from "@/components/WhyUs";
import { Stats } from "@/components/Stats";
import { Process } from "@/components/Process";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { QuoteForm } from "@/components/QuoteForm";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FloralAccent } from "@/components/FloralAccent";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesGrid />
      <Stats />
      <WhyUs />

      {/* Portfolio teaser */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent mb-3">
              Our Work
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand">
              Real Prints. Real Impact.
            </h2>
            <p className="text-brand/55 mt-3 max-w-lg mx-auto">
              A glimpse of the work we&apos;ve delivered to clients across
              Noida, Delhi, and NCR.
            </p>
          </div>
          <PortfolioGrid limit={6} showFilters={false} />
          <div className="text-center mt-10">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 font-semibold text-accent hover:gap-3 transition-all"
            >
              View Full Portfolio <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <Process />
      <Testimonials />

      {/* Quote form section */}
      <section className="py-20 bg-muted relative overflow-hidden" id="quote">
        <FloralAccent
          className="absolute -top-8 -left-8"
          size={260}
          opacity={0.07}
        />
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent mb-3">
              Get a Quote
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand">
              Tell Us What You Need
            </h2>
            <p className="text-brand/55 mt-3">
              We&apos;ll respond with a price and timeline within 30 minutes.
            </p>
          </div>
          <div className="bg-card rounded-3xl border border-border p-7 sm:p-10 shadow-card">
            <QuoteForm compact />
          </div>
        </div>
      </section>

      <FAQ />
    </>
  );
}
