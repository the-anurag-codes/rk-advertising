"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import {
  portfolioItems,
  portfolioCategories,
  type PortfolioCategory,
  type PortfolioItem,
} from "@/lib/portfolio";
import { cn } from "@/lib/utils";

interface PortfolioGridProps {
  limit?: number;
  showFilters?: boolean;
}

export function PortfolioGrid({ limit, showFilters = true }: PortfolioGridProps) {
  const [active, setActive] = useState<PortfolioCategory>("All");
  const [lightbox, setLightbox] = useState<PortfolioItem | null>(null);

  const filtered = (
    active === "All"
      ? portfolioItems
      : portfolioItems.filter((p) => p.category === active)
  ).slice(0, limit);

  return (
    <div>
      {/* Filter chips */}
      {showFilters && (
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {portfolioCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-all border",
                active === cat
                  ? "bg-accent text-accent-foreground border-accent"
                  : "bg-card text-brand/60 border-border hover:border-accent/40 hover:text-brand"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Grid */}
      <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        <AnimatePresence>
          {filtered.map((item) => (
            <motion.button
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={() => setLightbox(item)}
              className="group relative aspect-square rounded-2xl overflow-hidden border border-border hover:border-accent/40 shadow-card hover:shadow-card-hover transition-all"
              aria-label={`View ${item.title}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-brand/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                <p className="text-white font-semibold text-sm text-center leading-snug">
                  {item.title}
                </p>
                {item.client && (
                  <p className="text-white/60 text-xs mt-1">{item.client}</p>
                )}
                <span className="mt-2 text-xs bg-accent/20 text-accent px-2 py-0.5 rounded-full">
                  {item.category}
                </span>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-brand rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-video">
                <Image
                  src={lightbox.image}
                  alt={lightbox.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 768px"
                />
              </div>
              <div className="p-6">
                <p className="font-serif font-semibold text-brand-foreground text-xl">
                  {lightbox.title}
                </p>
                {lightbox.client && (
                  <p className="text-brand-foreground/50 text-sm mt-1">
                    Client: {lightbox.client}
                  </p>
                )}
                <span className="inline-block mt-3 text-xs bg-accent/20 text-accent px-3 py-1 rounded-full">
                  {lightbox.category}
                </span>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 w-9 h-9 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
