import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "./Reveal";

interface AboutCtaProps {
  heading?: string;
  subtitle?: string;
  primaryText?: string;
  primaryHref?: string;
  secondaryText?: string;
  secondaryHref?: string;
}

export function AboutCta({
  heading = "Ready to Work With Us?",
  subtitle = "Let's create something amazing together. We're just a message away.",
  primaryText = "Start a Conversation",
  primaryHref = "/contact",
  secondaryText = "Join Our Team",
  secondaryHref = "/careers",
}: AboutCtaProps) {
  return (
    <section
      aria-labelledby="about-cta-heading"
      className="bg-gradient-to-r from-[#04b86b] to-[#02a861] py-20 text-center text-white"
    >
      <Reveal variant="zoom-in" className="mx-auto max-w-4xl px-6">
        <h2
          id="about-cta-heading"
          className="text-3xl font-extrabold tracking-tight sm:text-4xl"
        >
          {heading}
        </h2>

        <p className="mx-auto mt-3.5 max-w-xl text-sm text-white/90 sm:text-base">
          {subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href={primaryHref}
            className="group inline-flex items-center gap-1.5 rounded-lg bg-white px-5 py-2.5 text-xs font-semibold text-[#049e5c] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-100 hover:shadow-md sm:text-sm"
          >
            <span>{primaryText}</span>
            <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <Link
            href={secondaryHref}
            className="inline-flex items-center rounded-lg border border-white/25 bg-black/15 px-5 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-black/25 sm:text-sm"
          >
            {secondaryText}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}