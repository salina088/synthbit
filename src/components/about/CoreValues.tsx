import { Lightbulb, Heart, Shield, Users, LucideIcon } from "lucide-react";
import { Reveal } from "./Reveal";

export interface CoreValueItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

const DEFAULT_VALUES: CoreValueItem[] = [
  {
    title: "Innovation",
    description:
      "We constantly push boundaries and embrace cutting-edge technologies to deliver exceptional solutions.",
    icon: Lightbulb,
  },
  {
    title: "Integrity",
    description:
      "We operate with transparency, honesty, and ethical practices in all our relationships.",
    icon: Heart,
  },
  {
    title: "Security",
    description:
      "We prioritize the protection of your data and systems with robust security measures.",
    icon: Shield,
  },
  {
    title: "Collaboration",
    description:
      "We work closely with clients as true partners, ensuring shared success at every step.",
    icon: Users,
  },
];

interface CoreValuesProps {
  badge?: string;
  heading?: string;
  subtitle?: string;
  values?: CoreValueItem[];
}

export function CoreValues({
  badge = "What Drives Us",
  heading = "Our Core Values",
  subtitle = "The principles that guide everything we do and every decision we make.",
  values = DEFAULT_VALUES,
}: CoreValuesProps) {
  return (
    <section
      aria-labelledby="core-values-heading"
      className="mt-20 border-t border-b border-white/5 bg-[#080d1a] py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal variant="fade-up" className="text-center">
          <span className="inline-block rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-medium text-emerald-300">
            {badge}
          </span>

          <h2
            id="core-values-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            {heading}
          </h2>

          <p className="mx-auto mt-3.5 max-w-2xl text-sm text-slate-400 sm:text-base">
            {subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} variant="fade-up" delay={idx * 100}>
                <div className="group flex h-full flex-col items-center rounded-2xl border border-white/10 bg-[#0b1222]/90 px-6 py-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400/40 hover:shadow-[0_12px_30px_rgba(16,185,129,0.1)]">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-500/10 text-emerald-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-emerald-500/20">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="text-base font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-[13px]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}