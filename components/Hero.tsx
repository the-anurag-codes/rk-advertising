"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { FloralAccent } from "./FloralAccent";
import { siteConfig } from "@/lib/site-config";

const heroImages = [
  { src: "/images/hero/flex-banner.jpg",  alt: "Large flex banner for a retail shop in Noida" },
  { src: "/images/services/glow-1.jpg",   alt: "LED glow sign board installation" },
  { src: "/images/hero/visiting-card.jpg",alt: "Premium visiting card printing" },
  { src: "/images/hero/brochure.jpg",     alt: "Professional brochure printing" },
];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center bg-background overflow-hidden pt-28 pb-16">
      {/* Background floral accent */}
      <FloralAccent
        className="absolute -top-16 -left-16"
        size={360}
        opacity={0.06}
      />
      <FloralAccent
        className="absolute -bottom-24 -right-24"
        size={320}
        opacity={0.05}
        flip
      />

      {/* CMYK registration dots (decorative) */}
      <div className="absolute top-1/3 left-4 flex flex-col gap-2 opacity-20 hidden lg:flex">
        {["#00B5D8", "#E91E63", "#FFD60A", "#0F1115"].map((c) => (
          <span
            key={c}
            className="w-3 h-3 rounded-full border-2"
            style={{ borderColor: c }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full">
        {/* Left — copy */}
        <div className="space-y-7">
          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-accent bg-accent/10 px-4 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Noida&apos;s Trusted Printers Since 1996
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-serif text-4xl sm:text-5xl xl:text-6xl font-bold text-brand leading-tight"
          >
            Printing that gets you{" "}
            <em className="not-italic text-accent">noticed</em> in Noida
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-brand/60 text-lg leading-relaxed max-w-lg"
          >
            Flex, vinyl, glow boards, visiting cards, brochures, and everything
            your brand needs to stand out — with same-day delivery in Noida.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground font-semibold px-7 py-3.5 rounded-xl hover:bg-accent-light transition-all shadow-gold text-base"
            >
              Get a Free Quote
              <ArrowRight size={18} />
            </Link>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center justify-center gap-2 bg-brand text-brand-foreground font-semibold px-7 py-3.5 rounded-xl hover:bg-brand-light transition-colors text-base"
            >
              <Phone size={18} />
              Call Now
            </a>
          </motion.div>

          {/* Trust bar */}
          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-x-6 gap-y-2 pt-2"
          >
            {[
              "Since 1996",
              "5000+ Orders",
              "Same-day flex printing",
              "Noida Sector-10",
            ].map((item) => (
              <span
                key={item}
                className="flex items-center gap-1.5 text-sm text-brand/50"
              >
                <span className="w-1 h-1 rounded-full bg-accent" />
                {item}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right — product image collage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative hidden lg:grid grid-cols-2 gap-4"
        >
          {/* Floral accent behind images */}
          <FloralAccent
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0"
            size={380}
            opacity={0.07}
          />

          {heroImages.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, y: i % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
              className={`relative rounded-2xl overflow-hidden shadow-card border border-border z-10 ${
                i === 0 ? "aspect-[4/3] col-span-2" : "aspect-square"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={i === 0}
              />
              {/* Gold accent border on first image */}
              {i === 0 && (
                <div className="absolute inset-0 border-2 border-accent/30 rounded-2xl pointer-events-none" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
