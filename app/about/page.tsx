import type { Metadata } from "next";
import Image from "next/image";
import { FloralAccent } from "@/components/FloralAccent";
import { Target, Eye, Heart } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about RK Advertising — founded by Ramraksha Vishwkarma in Noida in 1996. A 29-year legacy of quality printing and signage in Delhi NCR.",
};

const milestones = [
  {
    year: "1996",
    title: "The Beginning",
    description:
      "Ramraksha Vishwkarma starts RK Advertising out of a small workspace in Sector-10, Noida, with a single flex-printing machine and a passion for craft.",
  },
  {
    year: "2005",
    title: "Expanded Offerings",
    description:
      "Added glow sign board fabrication and vinyl printing. The client base grows to include restaurants, real-estate developers, and event companies.",
  },
  {
    year: "2015",
    title: "Digital Era",
    description:
      "Invested in large-format UV printing machines. Launched same-day delivery for flex orders within Noida — still a differentiator today.",
  },
  {
    year: "2020",
    title: "Resilience & Growth",
    description:
      "Despite industry headwinds, served essential businesses — hospitals, pharmacies, government signage. Grew the online quotation workflow.",
  },
  {
    year: "Today",
    title: "29 Years & Counting",
    description:
      "5000+ clients, 13 services, a team of dedicated artisans, and the same commitment to quality that Ramraksha ji brought on Day 1.",
  },
];

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To help every Noida business — from the corner shop to the corporate office — present their brand with clarity, quality, and confidence.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be the most trusted printing partner in Delhi NCR, known not just for speed and price, but for the care we put into every print.",
  },
  {
    icon: Heart,
    title: "Our Values",
    description:
      "Honesty in pricing, speed without compromising quality, design support for everyone, and a GST invoice on every single order.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-brand relative overflow-hidden">
        <FloralAccent
          className="absolute -top-8 -right-8"
          size={300}
          opacity={0.06}
        />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent mb-3">
            Our Story
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brand-foreground">
            About RK Advertising
          </h1>
          <p className="text-brand-foreground/55 mt-4 max-w-2xl mx-auto text-lg">
            A 29-year journey built on ink, trust, and the belief that every
            business deserves to be seen.
          </p>
        </div>
      </section>

      {/* Founder story */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent mb-4">
              Founder&apos;s Story
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand mb-6">
              Started with one machine. Built on trust.
            </h2>
            <div className="space-y-4 text-brand/65 leading-relaxed">
              <p>
                In 1996, Ramraksha Vishwkarma set up RK Advertising in a modest
                workspace in Sector-10, Noida. Armed with a single flex-printing
                machine and an eye for design, he served the businesses springing
                up in what was then a rapidly developing satellite city.
              </p>
              <p>
                Back then, a good print job meant physically travelling across
                Delhi. Ramraksha ji changed that — bringing quality printing to
                the doorstep of Noida&apos;s shopkeepers, builders, and event
                organizers. Word spread quickly. Clients came back. Referred
                friends. The business grew organically on the strength of the
                work.
              </p>
              <p>
                Twenty-nine years later, the shop has evolved — better machines,
                a full design team, same-day delivery, and 13 services — but the
                founding philosophy remains unchanged:{" "}
                <em className="text-brand font-medium not-italic">
                  treat every print job like it represents the client&apos;s
                  proudest moment.
                </em>
              </p>
              <p>
                Because for a restaurant putting up its first glow board, or a
                young entrepreneur printing their first visiting card — it often
                is.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-border shadow-card-hover">
              <Image
                src="/images/about/workshop.jpg"
                alt="Printing workshop at RK Advertising, Noida"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Founder name tag */}
            <div className="absolute -bottom-6 -left-6 bg-accent rounded-2xl px-5 py-4 shadow-gold">
              <p className="font-serif font-bold text-accent-foreground text-lg leading-tight">
                Ramraksha Vishwkarma
              </p>
              <p className="text-accent-foreground/70 text-sm">
                Proprietor, RK Advertising
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-brand">
              What Drives Us
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-card rounded-2xl p-8 border border-border hover:shadow-card-hover transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-5">
                  <v.icon size={24} />
                </div>
                <h3 className="font-serif font-semibold text-brand text-xl mb-3">
                  {v.title}
                </h3>
                <p className="text-brand/55 text-sm leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-background">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent mb-3">
              Our Journey
            </span>
            <h2 className="font-serif text-3xl font-bold text-brand">
              29 Years of Milestones
            </h2>
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-7 top-2 bottom-2 w-px bg-border" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div key={m.year} className="flex gap-6">
                  <div className="relative flex-shrink-0">
                    <div className="w-14 h-14 rounded-full bg-accent/10 border-2 border-accent/40 flex items-center justify-center z-10 relative">
                      <span className="font-serif font-bold text-accent text-xs leading-none text-center">
                        {m.year}
                      </span>
                    </div>
                  </div>
                  <div className="pb-2 pt-3">
                    <h3 className="font-serif font-semibold text-brand text-lg mb-1">
                      {m.title}
                    </h3>
                    <p className="text-brand/55 text-sm leading-relaxed">
                      {m.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team photo placeholder */}
      <section className="py-16 bg-muted">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-serif text-2xl font-bold text-brand mb-4">
            The Team Behind Every Print
          </h2>
          <p className="text-brand/55 mb-8 max-w-xl mx-auto">
            A dedicated crew of designers, press operators, and delivery
            partners — all committed to getting your order right, on time.
          </p>
          <div className="relative aspect-video rounded-3xl overflow-hidden border border-border shadow-card">
            <Image
              src="/images/about/team.jpg"
              alt="The RK Advertising team at their Noida workshop"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
            />
            <div className="absolute inset-0 bg-brand/40 flex items-end p-6">
              <p className="text-brand-foreground/80 text-sm">
                📸 Replace with a real team photo from your workshop
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-accent text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-accent-foreground mb-4">
            Ready to work with us?
          </h2>
          <p className="text-accent-foreground/70 mb-6">
            Get a free quote in minutes — no jargon, no hidden costs.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-accent-foreground text-accent font-semibold px-8 py-4 rounded-xl hover:opacity-90 transition-opacity text-base"
          >
            Get a Free Quote <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
