import { Award, Users, Clock, TrendingUp, LucideIcon } from "lucide-react";
import { Reveal } from "./Reveal";

export interface StatItem {
  value: string;
  label: string;
  icon: LucideIcon;
  iconColorClass: string;
}

const DEFAULT_STATS: StatItem[] = [
  {
    value: "140+",
    label: "Projects Completed",
    icon: Award,
    iconColorClass: "text-emerald-400",
  },
  {
    value: "91+",
    label: "Happy Clients",
    icon: Users,
    iconColorClass: "text-sky-400",
  },
  {
    value: "24/7",
    label: "Support Available",
    icon: Clock,
    iconColorClass: "text-purple-400",
  },
  {
    value: "98%",
    label: "Success Rate",
    icon: TrendingUp,
    iconColorClass: "text-amber-400",
  },
];

interface StatsStripProps {
  stats?: StatItem[];
}

export function StatsStrip({ stats = DEFAULT_STATS }: StatsStripProps) {
  return (
    <Reveal variant="fade-up" delay={150}>
      <section
        id="stats"
        className="mt-3 grid grid-cols-2 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1121]/95 backdrop-blur transition-colors duration-500 hover:border-white/20 sm:grid-cols-4 sm:divide-x sm:divide-y-0"
      >
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Reveal
              key={stat.label}
              variant="zoom-in"
              delay={idx * 100}
              className="group flex flex-col items-center px-6 py-9 text-center transition-colors duration-300 hover:bg-white/[0.03]"
            >
              <Icon
                className={`mb-3.5 h-6 w-6 transition-transform duration-300 group-hover:scale-115 ${stat.iconColorClass}`}
              />
              <div className="text-2xl font-extrabold text-white transition-transform duration-300 group-hover:-translate-y-0.5 sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs text-slate-400">{stat.label}</div>
            </Reveal>
          );
        })}
      </section>
    </Reveal>
  );
}