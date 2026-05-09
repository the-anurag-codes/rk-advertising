import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 text-center">
      <Logo size="lg" className="mb-10" />

      {/* Large 404 with CMYK colors */}
      <div className="flex items-center gap-1 mb-6" aria-hidden="true">
        <span className="font-serif text-8xl sm:text-9xl font-bold text-cmyk-c">4</span>
        <span className="font-serif text-8xl sm:text-9xl font-bold text-cmyk-m">0</span>
        <span className="font-serif text-8xl sm:text-9xl font-bold text-cmyk-y">4</span>
      </div>

      <h1 className="font-serif text-2xl font-bold text-brand mb-3">
        This page didn&apos;t print.
      </h1>
      <p className="text-brand/55 max-w-md mb-8 text-base leading-relaxed">
        The page you&apos;re looking for has moved, been deleted, or never
        existed. Don&apos;t worry — our banners always come out right.
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-7 py-3.5 rounded-xl hover:bg-accent-light transition-colors shadow-gold"
        >
          <Home size={18} />
          Back to Home
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-muted text-brand font-semibold px-7 py-3.5 rounded-xl hover:bg-border transition-colors"
        >
          <ArrowLeft size={18} />
          Get a Quote
        </Link>
      </div>
    </div>
  );
}
