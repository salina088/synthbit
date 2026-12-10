// src/components/careers/CareersStatsBar.tsx
import React from 'react';
import { Users, Globe, Heart, Briefcase } from 'lucide-react';
import { CareerStat } from '../../data/carrersData';

const ICON_MAP = {
  users: Users,
  globe: Globe,
  heart: Heart,
  briefcase: Briefcase,
};

interface CareersStatsBarProps {
  label: string;
  items: CareerStat[];
}

export const CareersStatsBar: React.FC<CareersStatsBarProps> = ({ label, items }) => {
  return (
    <div className="mx-auto max-w-6xl">
      <p className="mb-4 text-center text-[11px] font-semibold tracking-[0.22em] text-slate-400 uppercase">
        {label}
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => {
          const IconComponent = ICON_MAP[item.iconName];

          return (
            <div
              key={item.id}
              className="flex flex-col items-center justify-center rounded-xl border border-slate-800/90 bg-[#0D1322] px-6 py-8 text-center transition-colors hover:border-emerald-500/35"
            >
              <IconComponent className="mb-3.5 h-6 w-6 text-emerald-400" strokeWidth={1.75} />
              <span className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {item.value}
              </span>
              <span className="mt-1.5 text-xs text-slate-400">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};