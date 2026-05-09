"use client";

import { motion } from "framer-motion";
import { MessageSquare, FileText, Printer, Truck } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    number: "01",
    title: "Share Your Idea",
    description:
      "WhatsApp or call us with your requirements — service, size, quantity, and any design references.",
  },
  {
    icon: FileText,
    number: "02",
    title: "Get a Quote",
    description:
      "We respond within 30 minutes with a clear price and timeline. No hidden charges.",
  },
  {
    icon: Printer,
    number: "03",
    title: "We Print",
    description:
      "Your order goes on our in-house presses after artwork approval. Quality-checked before packaging.",
  },
  {
    icon: Truck,
    number: "04",
    title: "You Receive",
    description:
      "Same-day delivery in Noida or courier across Delhi NCR — we notify you at every step.",
  },
];

export function Process() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent mb-3">
            How It Works
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand">
            From Idea to Delivery in 4 Steps
          </h2>
        </div>

        <div className="relative">
          {/* Connecting dashed line (desktop) */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px border-t-2 border-dashed border-accent/30 z-0" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="flex flex-col items-center text-center"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full bg-accent/10 border-2 border-accent/30 flex items-center justify-center">
                    <step.icon className="text-accent" size={28} />
                  </div>
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center shadow">
                    {step.number.slice(-1)}
                  </span>
                </div>
                <h3 className="font-serif font-semibold text-brand text-lg mb-2">
                  {step.title}
                </h3>
                <p className="text-brand/55 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
