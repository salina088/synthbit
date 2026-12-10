'use client';

import React, { useEffect, useRef, useState } from 'react';
import { HERO_STATS } from '../../data/carrersData';
import { Footer } from '../../home/Footer';
import { CareersStatsBar } from './CareersStatsBar';
import { WhyJoinUsSection } from './WhyJoinUsSection';
import { OpenPositionsSection } from './OpenPositionsSection';
import { OurCultureSection } from './OurCultureSection';
import { ApplicationProcessSection } from './ApplicationProcessSection';
import { CareersCtaSection } from './CareersCtaSection';

const SubtleReveal: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
};

export const CareersPageContent: React.FC = () => {
  return (
    <div className="w-full bg-[#030508] text-white">
      <style>{`
        @keyframes careersFadeUpSubtle {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes careersAmbientFloat {
          0%,
          100% {
            transform: translateY(0px) scale(1);
            opacity: 0.9;
          }
          50% {
            transform: translateY(-6px) scale(1.03);
            opacity: 1;
          }
        }

        .careers-fade-up {
          animation: careersFadeUpSubtle 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .careers-fade-up-delay-1 {
          animation: careersFadeUpSubtle 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
        }

        .careers-fade-up-delay-2 {
          animation: careersFadeUpSubtle 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
        }

        .careers-ambient-glow {
          animation: careersAmbientFloat 7s ease-in-out infinite;
        }
      `}</style>

      <section className="relative overflow-hidden px-4 pt-14 pb-24 sm:px-6 lg:px-8">
        <div className="careers-ambient-glow pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_at_top,_rgba(20,184,166,0.14),_rgba(37,99,235,0.07),_transparent_72%)]" />

        <div className="relative">
          <div className="mx-auto max-w-3xl text-center">
            <span className="careers-fade-up inline-block rounded-full border border-[#10B981]/25 bg-[#0E2925] px-4 py-1 text-xs font-medium text-[#10B981]">
              Join Our Team
            </span>

            <h1 className="careers-fade-up-delay-1 mt-5 text-4xl font-black tracking-tight uppercase sm:text-5xl md:text-6xl">
              JOIN THE{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-500 bg-clip-text text-transparent">
                EMPIRE
              </span>
            </h1>

            <p className="careers-fade-up-delay-2 mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              We&apos;re always looking for talented individuals to help us push the boundaries of
              technology. Build your career with us.
            </p>
          </div>

          <div className="careers-fade-up-delay-2 mt-12">
            <CareersStatsBar label="EXPLORE OPPORTUNITIES" items={HERO_STATS} />
          </div>

          <SubtleReveal>
            <WhyJoinUsSection />
          </SubtleReveal>
        </div>
      </section>

      <SubtleReveal>
        <OpenPositionsSection />
      </SubtleReveal>

      <SubtleReveal>
        <OurCultureSection />
      </SubtleReveal>

      <SubtleReveal>
        <ApplicationProcessSection />
      </SubtleReveal>

      <SubtleReveal>
        <CareersCtaSection />
      </SubtleReveal>

      <Footer />
    </div>
  );
};