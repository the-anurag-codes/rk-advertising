"use client";

import { Clock, Award, Package, MapPin } from "lucide-react";

const items = [
  { icon: Award, text: "Since 1996" },
  { icon: Package, text: "5000+ Orders Delivered" },
  { icon: Clock, text: "Same-day Flex Printing" },
  { icon: MapPin, text: "Noida Sector-10" },
];

export function TrustStrip() {
  return (
    <div className="bg-accent/10 border-y border-accent/20 py-4">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-2">
          {items.map((item) => (
            <div
              key={item.text}
              className="flex items-center gap-2 text-sm font-medium text-brand/70"
            >
              <item.icon size={15} className="text-accent" />
              {item.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
