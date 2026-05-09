"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from "lucide-react";
import { Logo } from "./Logo";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/services";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand text-brand-foreground">
      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1 — Brand */}
        <div className="space-y-4">
          <Logo size="md" className="[&_span]:text-brand-foreground [&_span.text-accent]:text-accent" />
          <p className="text-brand-foreground/60 text-sm leading-relaxed mt-3">
            Noida&apos;s trusted printing and advertising partner since 1996. From
            visiting cards to 40-foot hoardings — we print it all.
          </p>
          {/* Social icons */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-accent/20 flex items-center justify-center transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-accent/20 flex items-center justify-center transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={16} />
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-accent/20 flex items-center justify-center transition-colors"
              aria-label="WhatsApp"
            >
              {/* WhatsApp icon (inline SVG) */}
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Column 2 — Services */}
        <div>
          <h3 className="font-serif font-semibold text-lg mb-5">Services</h3>
          <ul className="space-y-2">
            {services.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/services#${s.slug}`}
                  className="text-brand-foreground/60 hover:text-accent text-sm transition-colors"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 — Contact */}
        <div>
          <h3 className="font-serif font-semibold text-lg mb-5">Contact</h3>
          <ul className="space-y-3 text-sm text-brand-foreground/70">
            <li>
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-start gap-2.5 hover:text-accent transition-colors"
              >
                <Phone size={14} className="mt-0.5 flex-shrink-0" />
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-start gap-2.5 hover:text-accent transition-colors"
              >
                <Mail size={14} className="mt-0.5 flex-shrink-0" />
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin size={14} className="mt-0.5 flex-shrink-0" />
              {siteConfig.address.full}
            </li>
            <li className="flex items-start gap-2.5">
              <Clock size={14} className="mt-0.5 flex-shrink-0" />
              <span>
                Mon–Fri: {siteConfig.hours.weekdays}
                <br />
                Sat: {siteConfig.hours.saturday}
                <br />
                Sun: {siteConfig.hours.sunday}
              </span>
            </li>
          </ul>
        </div>

        {/* Column 4 — Quick Links + Map */}
        <div>
          <h3 className="font-serif font-semibold text-lg mb-5">Quick Links</h3>
          <ul className="space-y-2 mb-6 text-sm">
            {[
              { href: "/", label: "Home" },
              { href: "/services", label: "All Services" },
              { href: "/portfolio", label: "Our Work" },
              { href: "/about", label: "About Us" },
              { href: "/contact", label: "Get a Quote" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-brand-foreground/60 hover:text-accent transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          {/* Map embed */}
          <div className="rounded-xl overflow-hidden h-32 border border-white/10">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.0!2d77.3265!3d28.5839!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM1JzAxLjYiTiA3N8KwMTknMzUuNCJF!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="128"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="RK Advertising location map"
              className="grayscale"
            />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-brand-foreground/40">
          <p>
            © {year} RK Advertising, Noida. All rights reserved. GST invoice
            provided.
          </p>
          <p>
            Designed with{" "}
            <span className="text-red-400" aria-label="love">
              ❤
            </span>{" "}
            in Noida
          </p>
        </div>
      </div>
    </footer>
  );
}
