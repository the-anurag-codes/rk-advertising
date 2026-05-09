"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { type Service } from "@/lib/services";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  service: Service;
  index?: number;
}

export function ServiceCard({ service }: ServiceCardProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Icon = (LucideIcons as any)[service.icon] as React.FC<{ size?: number; className?: string }>;

  return (
    <div
      className={cn(
        "group relative bg-card rounded-2xl p-6 border border-border",
        "hover:border-accent/40 hover:shadow-card-hover hover:-translate-y-1",
        "transition-all duration-200 flex flex-col gap-4"
      )}
    >
      {service.popular && (
        <span className="absolute top-4 right-4 text-[10px] font-semibold uppercase tracking-wider text-accent bg-accent/10 px-2.5 py-0.5 rounded-full">
          Popular
        </span>
      )}
      <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
        {Icon && <Icon size={22} />}
      </div>
      <div>
        <h3 className="font-serif font-semibold text-brand text-lg leading-snug mb-1.5">
          {service.name}
        </h3>
        <p className="text-brand/55 text-sm leading-relaxed">
          {service.shortDescription}
        </p>
      </div>
      <Link
        href={`/services#${service.slug}`}
        className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:gap-2.5 transition-all"
      >
        Learn more <ArrowRight size={14} />
      </Link>
    </div>
  );
}
