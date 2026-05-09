"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const stats = [
  { value: 29,   suffix: "+",   label: "Years of Excellence" },
  { value: 5000, suffix: "+",   label: "Happy Clients" },
  { value: 13,   suffix: "",    label: "Print Services" },
  { value: 24,   suffix: "-hr", label: "Turnaround Available" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const steps = 40;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) { setCount(value); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, 1400 / steps);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

export function Stats() {
  return (
    <section className="py-16 bg-brand">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-white/10">
          {stats.map((stat) => (
            <div key={stat.label} className="lg:px-8 text-center">
              <div className="font-serif text-4xl sm:text-5xl font-bold text-brand-foreground">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-brand-foreground/50 text-sm mt-1 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
