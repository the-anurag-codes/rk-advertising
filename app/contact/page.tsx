import type { Metadata } from "next";
import { QuoteForm } from "@/components/QuoteForm";
import { FloralAccent } from "@/components/FloralAccent";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us — Get a Free Quote",
  description:
    "Request a free printing quote from RK Advertising, Noida. Call, WhatsApp, or fill the form — we respond within 30 minutes.",
};

export default function ContactPage() {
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
            Let&apos;s Talk
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brand-foreground">
            Get a Free Quote
          </h1>
          <p className="text-brand-foreground/55 mt-4 max-w-xl mx-auto text-lg">
            Tell us what you need and we&apos;ll respond within 30 minutes
            with a clear price and timeline.
          </p>
        </div>
      </section>

      {/* Main grid */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Contact info sidebar */}
          <aside className="lg:col-span-2 space-y-6">
            <h2 className="font-serif text-2xl font-bold text-brand">
              Contact Details
            </h2>

            {/* Cards */}
            {[
              {
                icon: Phone,
                label: "Call Us",
                value: siteConfig.phoneDisplay,
                href: `tel:${siteConfig.phone}`,
                sub: "Mon–Sat, 9 AM – 8 PM",
              },
              {
                icon: Mail,
                label: "Email",
                value: siteConfig.email,
                href: `mailto:${siteConfig.email}`,
                sub: "We reply within a few hours",
              },
              {
                icon: MapPin,
                label: "Visit Us",
                value: siteConfig.address.full,
                href: `https://maps.google.com/?q=${siteConfig.address.full}`,
                sub: "Near Sector-10 Metro Station",
              },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.icon === MapPin ? "_blank" : undefined}
                rel={c.icon === MapPin ? "noopener noreferrer" : undefined}
                className="flex items-start gap-4 bg-card border border-border rounded-2xl p-5 hover:border-accent/40 hover:shadow-card transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                  <c.icon size={20} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand/40 mb-0.5">
                    {c.label}
                  </p>
                  <p className="font-medium text-brand text-sm">{c.value}</p>
                  <p className="text-brand/40 text-xs mt-0.5">{c.sub}</p>
                </div>
              </a>
            ))}

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#25D366] text-white font-semibold px-5 py-4 rounded-2xl hover:opacity-90 transition-opacity w-full justify-center"
            >
              <MessageCircle size={20} />
              Chat on WhatsApp — Instant Reply
            </a>

            {/* Business hours */}
            <div className="bg-card border border-border rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Clock size={16} className="text-accent" />
                <h3 className="font-semibold text-brand text-sm uppercase tracking-wider">
                  Business Hours
                </h3>
              </div>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-border">
                  {[
                    ["Monday – Friday", siteConfig.hours.weekdays],
                    ["Saturday", siteConfig.hours.saturday],
                    ["Sunday", siteConfig.hours.sunday],
                  ].map(([day, hrs]) => (
                    <tr key={day}>
                      <td className="py-2 text-brand/55">{day}</td>
                      <td className="py-2 text-brand font-medium text-right">
                        {hrs}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </aside>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-card rounded-3xl border border-border p-7 sm:p-10 shadow-card">
              <h2 className="font-serif text-2xl font-bold text-brand mb-2">
                Send Your Requirements
              </h2>
              <p className="text-brand/50 text-sm mb-7">
                We respond with a price and timeline within 30 minutes.
              </p>
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-background pb-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="rounded-3xl overflow-hidden border border-border shadow-card h-80 sm:h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.0!2d77.3265!3d28.5839!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM1JzAxLjYiTiA3N8KwMTknMzUuNCJF!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="RK Advertising — D-325, Sector-10, Noida"
            />
          </div>
          <p className="text-center text-brand/40 text-sm mt-3">
            D-325, First Floor, Sector-10, Noida — Near Sector-10 Metro Station
          </p>
        </div>
      </section>
    </>
  );
}
