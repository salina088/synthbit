import React from 'react';
import { GraduationCap, Heart, Rocket, Users } from 'lucide-react';
import { CULTURE_VALUES } from '../../data/carrersData';

// Replace these paths with your own images (for example: '/images/culture-1.jpg')
const STAND_FOR_PHOTOS = {
  topLeft: {
    src: '/images/services/whychooseus.jpg',
    alt: 'Team collaborating around laptops',
  },
  bottomLeft: {
    src: '/images/people.jpg',
    alt: 'Developers reviewing code together',
  },
  topRight: {
    src: '/images/hand.jpg',
    alt: 'Team member pointing at screen during review',
  },
  bottomRight: {
    src: '/images/grp.jpg',
    alt: 'Team brainstorming on a planning board',
  },
};

const ICON_MAP = {
  rocket: Rocket,
  heart: Heart,
  graduationCap: GraduationCap,
  users: Users,
};

export const OurCultureSection: React.FC = () => {
  return (
    <section className="w-full bg-[#030508] px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <span className="inline-block rounded-full border border-[#10B981]/25 bg-[#0E2925] px-3.5 py-1 text-xs font-medium text-[#10B981]">
            Our Culture
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            What We <span className="text-[#10B981]">Stand For</span>
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-400 sm:text-base">
            Our values shape our culture and guide everything we do. They help us build a workplace
            where everyone can thrive and do their best work.
          </p>

          <div className="mt-8 space-y-5">
            {CULTURE_VALUES.map((item) => {
              const IconComponent = ICON_MAP[item.iconName];

              return (
                <div
                  key={item.id}
                  className="group flex items-start gap-4 transition-transform duration-300 hover:translate-x-1"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#10B981]/20 bg-[#0D2322] text-[#10B981] transition-all duration-300 group-hover:scale-105 group-hover:border-[#10B981]/45 group-hover:bg-[#102C2A]">
                    <IconComponent className="h-4 w-4" strokeWidth={1.85} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white sm:text-base">{item.title}</h3>
                    <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-6">
          <div className="flex flex-col gap-4">
            <div className="group h-64 overflow-hidden rounded-xl border border-slate-800/80 transition-colors duration-300 hover:border-[#10B981]/40 sm:h-72">
              <img
                src={STAND_FOR_PHOTOS.topLeft.src}
                alt={STAND_FOR_PHOTOS.topLeft.alt}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>

            <div className="group h-40 overflow-hidden rounded-xl border border-slate-800/80 transition-colors duration-300 hover:border-[#10B981]/40 sm:h-44">
              <img
                src={STAND_FOR_PHOTOS.bottomLeft.src}
                alt={STAND_FOR_PHOTOS.bottomLeft.alt}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="group h-40 overflow-hidden rounded-xl border border-slate-800/80 transition-colors duration-300 hover:border-[#10B981]/40 sm:h-44">
              <img
                src={STAND_FOR_PHOTOS.topRight.src}
                alt={STAND_FOR_PHOTOS.topRight.alt}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>

            <div className="group h-64 overflow-hidden rounded-xl border border-slate-800/80 transition-colors duration-300 hover:border-[#10B981]/40 sm:h-72">
              <img
                src={STAND_FOR_PHOTOS.bottomRight.src}
                alt={STAND_FOR_PHOTOS.bottomRight.alt}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};