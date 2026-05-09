import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import * as LucideIcons from "lucide-react";
import { services } from "@/lib/services";
import { QuoteForm } from "@/components/QuoteForm";
import { FloralAccent } from "@/components/FloralAccent";
import { ArrowRight, Clock, Package } from "lucide-react";

export const metadata: Metadata = {
  title: "Printing Services",
  description:
    "Explore all 13 printing and advertising services by RK Advertising, Noida — flex printing, vinyl, glow sign boards, visiting cards, brochures, standees, and more.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero strip */}
      <section className="pt-32 pb-16 bg-brand relative overflow-hidden">
        <FloralAccent
          className="absolute -top-12 -right-12"
          size={320}
          opacity={0.06}
        />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent mb-3">
            Everything We Print
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brand-foreground">
            Our Services
          </h1>
          <p className="text-brand-foreground/55 mt-4 max-w-2xl mx-auto text-lg">
            From a single visiting card to a 40-foot flex hoarding — 13
            services, one trusted partner, same-day delivery in Noida.
          </p>
        </div>
      </section>

      {/* Services detail sections */}
      <div className="bg-background">
        {services.map((service, idx) => {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const Icon = (LucideIcons as any)[service.icon] as React.FC<{ size?: number; className?: string }>;
          const isEven = idx % 2 === 0;

          return (
            <section
              key={service.id}
              id={service.slug}
              className={`py-16 sm:py-20 ${isEven ? "bg-background" : "bg-muted"}`}
            >
              <div className="max-w-7xl mx-auto px-4">
                <div className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${!isEven ? "lg:flex-row-reverse" : ""}`}>
                  {/* Text side */}
                  <div className={isEven ? "" : "lg:order-2"}>
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                        {Icon && <Icon size={24} />}
                      </div>
                      {service.popular && (
                        <span className="text-xs font-semibold uppercase tracking-wider text-accent bg-accent/10 px-3 py-1 rounded-full">
                          Popular
                        </span>
                      )}
                    </div>
                    <h2 className="font-serif text-3xl font-bold text-brand mb-4">
                      {service.name}
                    </h2>
                    <p className="text-brand/65 leading-relaxed mb-6">
                      {service.fullDescription}
                    </p>

                    {/* Meta */}
                    <div className="grid grid-cols-2 gap-4 mb-7">
                      <div className="bg-card rounded-xl p-4 border border-border">
                        <div className="flex items-center gap-2 text-accent mb-1">
                          <Clock size={15} />
                          <span className="text-xs font-semibold uppercase tracking-wide">
                            Turnaround
                          </span>
                        </div>
                        <p className="text-brand font-medium text-sm">
                          {service.turnaround}
                        </p>
                      </div>
                      <div className="bg-card rounded-xl p-4 border border-border">
                        <div className="flex items-center gap-2 text-accent mb-1">
                          <Package size={15} />
                          <span className="text-xs font-semibold uppercase tracking-wide">
                            Min. Order
                          </span>
                        </div>
                        <p className="text-brand font-medium text-sm">
                          {service.minOrder}
                        </p>
                      </div>
                    </div>

                    {service.materials && (
                      <div className="mb-7">
                        <p className="text-xs font-semibold uppercase tracking-wider text-brand/40 mb-2">
                          Materials Available
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {service.materials.map((m) => (
                            <span
                              key={m}
                              className="text-sm bg-card border border-border px-3 py-1 rounded-full text-brand/60"
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <Link
                      href={`/contact?service=${encodeURIComponent(service.name)}`}
                      className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-6 py-3 rounded-xl hover:bg-accent-light transition-colors shadow-gold"
                    >
                      Request Quote for {service.name}
                      <ArrowRight size={16} />
                    </Link>
                  </div>

                  {/* Images side */}
                  <div className={`grid grid-cols-2 gap-3 ${isEven ? "" : "lg:order-1"}`}>
                    {service.images.slice(0, 4).map((img, i) => (
                      <div
                        key={img}
                        className={`relative rounded-2xl overflow-hidden border border-border shadow-card ${
                          i === 0 ? "col-span-2 aspect-video" : "aspect-square"
                        }`}
                      >
                        <Image
                          src={img}
                          alt={`${service.name} sample ${i + 1}`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* CTA quote form */}
      <section className="py-20 bg-brand">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl font-bold text-brand-foreground">
              Ready to Print?
            </h2>
            <p className="text-brand-foreground/55 mt-3">
              Fill in your requirements and we&apos;ll get back to you within 30
              minutes with a quote.
            </p>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
