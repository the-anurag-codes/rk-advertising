"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export function Logo({ className, showText = true, size = "md" }: LogoProps) {
  const sizes = { sm: 32, md: 40, lg: 56 };
  const px = sizes[size];

  return (
    <Link href="/" className={cn("flex items-center gap-3 group", className)}>
      {/* CMYK concentric arcs SVG logo */}
      <svg
        width={px}
        height={px}
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="flex-shrink-0"
      >
        {/* Outermost arc — Cyan */}
        <path
          d="M8 28 A20 20 0 0 1 48 28"
          stroke="#00B5D8"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Second arc — Magenta */}
        <path
          d="M11 34 A17 17 0 0 1 45 34"
          stroke="#E91E63"
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Third arc — Yellow */}
        <path
          d="M14.5 39 A13.5 13.5 0 0 1 41.5 39"
          stroke="#FFD60A"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        {/* Inner arc — Black/Charcoal */}
        <path
          d="M18.5 43.5 A9.5 9.5 0 0 1 37.5 43.5"
          stroke="#0F1115"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Center dot */}
        <circle cx="28" cy="46" r="2.5" fill="#D4AF37" />
      </svg>

      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "font-serif font-bold tracking-tight text-brand",
              size === "sm" && "text-base",
              size === "md" && "text-xl",
              size === "lg" && "text-2xl"
            )}
          >
            RK Advertising
          </span>
          <span
            className={cn(
              "text-accent font-sans font-medium tracking-widest uppercase",
              size === "sm" && "text-[8px]",
              size === "md" && "text-[10px]",
              size === "lg" && "text-xs"
            )}
          >
            Since 1996
          </span>
        </div>
      )}
    </Link>
  );
}
