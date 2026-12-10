import React from 'react';
import {
  Award,
  Globe,
  Heart,
  GraduationCap,
  TrendingUp,
  Coffee,
} from 'lucide-react';
import { BenefitItem } from '../../data/carrersData';

const ICON_MAP = {
  award: Award,
  globe: Globe,
  heart: Heart,
  graduationCap: GraduationCap,
  trendingUp: TrendingUp,
  coffee: Coffee,
};

interface BenefitCardProps {
  benefit: BenefitItem;
}

export const BenefitCard: React.FC<BenefitCardProps> = ({ benefit }) => {
  const IconComponent = ICON_MAP[benefit.iconName];

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-slate-800/80 bg-[#0B0F17] px-6 py-9 text-center transition-colors hover:border-emerald-500/35">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
        <IconComponent className="h-5 w-5" strokeWidth={1.8} />
      </div>

      <h3 className="text-base font-bold text-white">{benefit.title}</h3>

      <p className="mt-2 max-w-[260px] text-xs leading-relaxed text-slate-400">
        {benefit.description}
      </p>
    </div>
  );
};