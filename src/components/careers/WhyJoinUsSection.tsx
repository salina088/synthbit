import React from 'react';
import { WHY_JOIN_BENEFITS } from '../../data/carrersData';
import { BenefitCard } from './BenefitCard';

export const WhyJoinUsSection: React.FC = () => {
  return (
    <div className="mx-auto mt-24 max-w-6xl">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-block rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-400">
          Why Join Us
        </span>

        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          More Than Just a <span className="text-emerald-400">Job</span>
        </h2>

        <p className="mt-3 text-sm text-slate-400 sm:text-base">
          We offer an environment where you can grow, innovate, and make a real impact
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {WHY_JOIN_BENEFITS.map((benefit) => (
          <BenefitCard key={benefit.id} benefit={benefit} />
        ))}
      </div>
    </div>
  );
};