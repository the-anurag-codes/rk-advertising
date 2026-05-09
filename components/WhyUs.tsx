"use client";

import { motion } from "framer-motion";
import { Printer, Zap, IndianRupee, Palette } from "lucide-react";
import { FloralAccent } from "./FloralAccent";

const reasons = [
  {
    icon: Printer,
    title: "In-House Printing",
    description:
      "Our own presses mean no middlemen, faster turnaround, and complete quality control on every job.",
    color: "text-cmyk-c",
    bg: "bg-cmyk-c/10",
  },
  {
    icon: Zap,
    title: "Same-Day Delivery in Noida",
    description:
      "Order before 12 PM and receive your flex banners the same day. No other printer in Sector-10 matches this speed.",
    color: "text-cmyk-m",
    bg: "bg-cmyk-m/10",
  },
  {
    icon: IndianRupee,
    title: "Bulk-Order Pricing",
    description:
      "Volume discounts on all products. The more you order, the more you save — perfect for events, elections, and retail chains.",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: Palette,
    title: "Design Support Included",
    description:
      "No designer? No problem. Our in-house creative team will design your artwork at no extra cost on qualifying orders.",
    color: "text-cmyk-c",
    bg: "bg-cmyk-c/10",
  },
];

export function WhyUs() {
  return (
    <section className="py-20 bg-muted relative overflow-hidden">
      <FloralAccent
        className="absolute -top-12 -right-12"
        size={280}
        opacity={0.07}
      />
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent mb-3">
            Why Choose Us
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand">
            The RK Advertising Difference
          </h2>
          <p className="text-brand/55 mt-3 max-w-xl mx-auto">
            29 years of printing experience — and we still treat every order
            like it&apos;s our first.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-2xl p-7 border border-border hover:shadow-card-hover transition-shadow"
            >
              <div
                className={`w-12 h-12 rounded-xl ${r.bg} flex items-center justify-center mb-5`}
              >
                <r.icon className={r.color} size={24} />
              </div>
              <h3 className="font-serif font-semibold text-brand text-lg mb-2">
                {r.title}
              </h3>
              <p className="text-brand/55 text-sm leading-relaxed">
                {r.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
