import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CAREER_CTA_CONTENT } from '../../data/carrersData';

export const CareersCtaSection: React.FC = () => {
  return (
    <section className="w-full bg-[#030508] px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <Sparkles className="mb-5 h-7 w-7 text-[#10B981]" strokeWidth={1.75} />

        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {CAREER_CTA_CONTENT.heading}
        </h2>

        <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
          {CAREER_CTA_CONTENT.description}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <Link
            href={CAREER_CTA_CONTENT.primaryCta.href}
            className="inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-5 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-[#0ea572] sm:text-sm"
          >
            <span>{CAREER_CTA_CONTENT.primaryCta.label}</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>

          <Link
            href={CAREER_CTA_CONTENT.secondaryCta.href}
            className="inline-flex items-center justify-center rounded-lg border border-[#232B3E] bg-[#0B101D] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-slate-600 hover:bg-[#111827] sm:text-sm"
          >
            {CAREER_CTA_CONTENT.secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
};