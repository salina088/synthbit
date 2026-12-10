"use client";

import { useEffect, useRef, useState } from "react";
import { Rocket, Award, Zap, Target, LucideIcon } from "lucide-react";

export interface MilestoneItem {
  year: string;
  title: string;
  description: string;
  icon: LucideIcon;
  side: "left" | "right";
}

const DEFAULT_MILESTONES: MilestoneItem[] = [
  {
    year: "2024",
    title: "Company Founded",
    description:
      "Synthbit was established with a vision to transform digital experiences.",
    icon: Rocket,
    side: "left",
  },
  {
    year: "2025",
    title: "First Major Client",
    description:
      "Secured partnership with Fortune 500 company for digital transformation.",
    icon: Award,
    side: "right",
  },
  {
    year: "2025",
    title: "Global Expansion",
    description:
      "Opened offices in Europe and Asia to serve international clients.",
    icon: Zap,
    side: "left",
  },
  {
    year: "2025",
    title: "Industry Recognition",
    description:
      "Named 'Best Software Development Company' by Tech Weekly.",
    icon: Target,
    side: "right",
  },
];

interface MilestoneCardProps {
  item: MilestoneItem;
  index: number;
}

function MilestoneCard({ item, index }: MilestoneCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Icon = item.icon;
  const fromOffset =
    item.side === "left" ? "-translate-x-5" : "translate-x-5";

  return (
    <div
      ref={cardRef}
      style={{ transitionDelay: `${index * 90}ms` }}
      className={`group relative rounded-2xl border border-white/10 bg-[#080d1a]/95 p-6 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-emerald-400/35 hover:shadow-[0_0_30px_rgba(16,185,129,0.12)] sm:p-7 ${
        visible
          ? "translate-x-0 translate-y-0 opacity-100"
          : `${fromOffset} translate-y-3 opacity-0`
      }`}
    >
      <div className="flex items-center gap-2.5">
        <span className="rounded-md border border-emerald-400/25 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
          {item.year}
        </span>
        <Icon className="h-4 w-4 text-emerald-400 transition-transform duration-300 group-hover:scale-110" />
      </div>

      <h3 className="mt-4 text-lg font-bold text-white sm:text-xl">
        {item.title}
      </h3>

      <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
        {item.description}
      </p>
    </div>
  );
}

interface KeyMilestonesProps {
  badge?: string;
  heading?: string;
  subtitle?: string;
  milestones?: MilestoneItem[];
}

export function KeyMilestones({
  badge = "Our Journey",
  heading = "Key Milestones",
  subtitle = "A timeline of our growth and achievements",
  milestones = DEFAULT_MILESTONES,
}: KeyMilestonesProps) {
  return (
    <section
      aria-labelledby="key-milestones-heading"
      className="relative bg-[#050811] py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <span className="inline-block rounded-full border border-white/10 bg-[#0b1222] px-3.5 py-1 text-[11px] font-medium text-emerald-300">
            {badge}
          </span>

          <h2
            id="key-milestones-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            {heading}
          </h2>

          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            {subtitle}
          </p>
        </div>

        <div className="relative mt-16">
          {/* Center vertical timeline line on desktop */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/15 to-transparent md:block"
          />

          <div className="space-y-8 md:space-y-10">
            {milestones.map((item, idx) => (
              <div
                key={`${item.year}-${item.title}`}
                className="grid items-center gap-6 md:grid-cols-2 md:gap-12"
              >
                {item.side === "left" ? (
                  <>
                    <MilestoneCard item={item} index={idx} />
                    <div className="hidden md:block" />
                  </>
                ) : (
                  <>
                    <div className="hidden md:block" />
                    <MilestoneCard item={item} index={idx} />
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}