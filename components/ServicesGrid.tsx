"use client";

import { services } from "@/lib/services";
import { ServiceCard } from "./ServiceCard";

export function ServicesGrid() {
  return (
    <section className="py-20 bg-background" id="services">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent mb-3">
            What We Do
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand">
            13 Services. One Trusted Printer.
          </h2>
          <p className="text-brand/55 mt-3 max-w-xl mx-auto text-base">
            From a single visiting card to a 40-foot hoarding — every order
            gets the same care and precision.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
