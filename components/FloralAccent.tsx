"use client";

import { cn } from "@/lib/utils";

interface FloralAccentProps {
  className?: string;
  opacity?: number;
  size?: number;
  flip?: boolean;
}

export function FloralAccent({
  className,
  opacity = 0.08,
  size = 200,
  flip = false,
}: FloralAccentProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("pointer-events-none select-none", className)}
      style={{
        opacity,
        transform: flip ? "scaleX(-1)" : undefined,
      }}
      aria-hidden="true"
    >
      {/* Decorative floral/medallion pattern echoing the visiting card motif */}
      <circle cx="100" cy="100" r="90" stroke="#D4AF37" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="70" stroke="#D4AF37" strokeWidth="1" />
      <circle cx="100" cy="100" r="50" stroke="#D4AF37" strokeWidth="0.8" />
      {/* Petal shapes */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const cx = 100 + 70 * Math.cos(rad);
        const cy = 100 + 70 * Math.sin(rad);
        return (
          <ellipse
            key={angle}
            cx={cx}
            cy={cy}
            rx="14"
            ry="22"
            fill="#D4AF37"
            transform={`rotate(${angle + 90} ${cx} ${cy})`}
          />
        );
      })}
      {/* Inner petal layer */}
      {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const cx = 100 + 50 * Math.cos(rad);
        const cy = 100 + 50 * Math.sin(rad);
        return (
          <ellipse
            key={angle}
            cx={cx}
            cy={cy}
            rx="9"
            ry="16"
            fill="#D4AF37"
            transform={`rotate(${angle + 90} ${cx} ${cy})`}
          />
        );
      })}
      {/* Center */}
      <circle cx="100" cy="100" r="16" fill="#D4AF37" />
      <circle cx="100" cy="100" r="8" fill="none" stroke="#fff" strokeWidth="1.5" />
    </svg>
  );
}
