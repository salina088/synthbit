import React from 'react';
import { ArrowRight, Award, Briefcase, Coffee, Users } from 'lucide-react';
import { APPLICATION_STEPS } from '../../data/carrersData';

const ICON_MAP = {
  briefcase: Briefcase,
  users: Users,
  coffee: Coffee,
  award: Award,
};

export const ApplicationProcessSection: React.FC = () => {
  return (
    <section className="w-full bg-[#0B101D] px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#10B981]/25 bg-[#0E2925] px-3.5 py-1 text-xs font-medium text-[#10B981]">
            How It Works
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Simple <span className="text-[#10B981]">Application</span> Process
          </h2>

          <p className="mt-2.5 text-sm text-slate-400 sm:text-base">
            4 steps to your dream career at Synthbit
          </p>
        </div>

        {/* 4 Steps Row */}
        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {APPLICATION_STEPS.map((step, index) => {
            const IconComponent = ICON_MAP[step.iconName];
            const isLast = index === APPLICATION_STEPS.length - 1;

            return (
              <div key={step.id} className="relative flex flex-col items-center text-center">
                {/* Circular Icon Badge */}
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#10B981]/25 bg-[#0E2925] text-[#10B981]">
                  <IconComponent className="h-5 w-5" strokeWidth={1.75} />
                </div>

                {/* Arrow Connector Between Steps on Desktop */}
                {!isLast && (
                  <ArrowRight
                    className="pointer-events-none hidden h-4 w-4 text-slate-400 lg:block lg:w-4 lg:translate-x-[calc(100%+2.25rem)] lg:-translate-y-4 lg:self-start"
                    strokeWidth={1.75}
                  />
                )}

                <h3 className="mt-4 text-base font-bold text-white">{step.title}</h3>
                <p className="mt-1.5 max-w-[210px] text-xs leading-relaxed text-slate-400">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};