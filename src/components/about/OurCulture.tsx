"use client";

import { Check } from "lucide-react";
import { Reveal } from "./Reveal";

export interface CulturePoint {
  emoji: string;
  text: string;
}

const DEFAULT_POINTS: CulturePoint[] = [
  { emoji: "🏆", text: "Excellence in everything we do" },
  { emoji: "🤝", text: "Collaborative & supportive environment" },
  { emoji: "📚", text: "Continuous learning & growth" },
  { emoji: "💡", text: "Innovation-driven mindset" },
];

export interface CultureImages {
  topLeft: string;
  topRight: string;
  bottomLeft: string;
  bottomRight: string;
}

const DEFAULT_IMAGES: CultureImages = {
  topLeft:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
  topRight:
    "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
  bottomLeft: "/images/analytics.jpg",
  bottomRight:
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
};

interface OurCultureProps {
  badge?: string;
  headingStart?: string;
  headingHighlight?: string;
  headingEnd?: string;
  description?: string;
  points?: CulturePoint[];
  images?: CultureImages;
}

export function OurCulture({
  badge = "Our Culture",
  headingStart = "A Place Where ",
  headingHighlight = "Innovation",
  headingEnd = " Thrives",
  description = "At Synthbit, we believe that great work happens when people feel inspired, valued, and empowered. Our culture is built on collaboration, continuous learning, and a shared passion for technology.",
  points = DEFAULT_POINTS,
  images = DEFAULT_IMAGES,
}: OurCultureProps) {
  return (
    <section
      aria-labelledby="our-culture-heading"
      className="relative bg-[#050811] py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Text & Checklist */}
        <div className="lg:col-span-5">
          <Reveal variant="fade-up" delay={0}>
            <span className="inline-block rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-medium text-emerald-300">
              {badge}
            </span>
          </Reveal>

          <Reveal variant="fade-up" delay={100}>
            <h2
              id="our-culture-heading"
              className="mt-5 text-3xl leading-[1.15] font-extrabold tracking-tight text-white sm:text-5xl"
            >
              {headingStart}
              <span className="text-emerald-400">{headingHighlight}</span>
              {headingEnd}
            </h2>
          </Reveal>

          <Reveal variant="fade-up" delay={180}>
            <p className="mt-5 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
              {description}
            </p>
          </Reveal>

          <ul className="mt-7 space-y-3.5">
            {points.map((point, idx) => (
              <Reveal key={point.text} variant="fade-left" delay={240 + idx * 80}>
                <li className="flex items-center gap-3 text-xs font-medium text-slate-200 transition-transform duration-300 hover:translate-x-1.5 sm:text-sm">
                  <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span aria-hidden="true">{point.emoji}</span>
                  <span>{point.text}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Right Column: Staggered 2x2 Image Grid */}
        <Reveal variant="fade-right" delay={150} className="lg:col-span-7">
          <div className="grid grid-cols-2 gap-4">
            {/* Left Image Stack */}
            <div className="space-y-4">
              <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0b1222] transition hover:border-emerald-400/35">
                <img
                  src={images.topLeft}
                  alt="Team collaborating around laptops"
                  className="h-44 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-48"
                />
              </div>
              <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0b1222] transition hover:border-emerald-400/35">
                <img
                  src={images.bottomLeft}
                  alt="Analytics dashboard interface"
                  className="h-44 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-48"
                />
              </div>
            </div>

            {/* Right Image Stack */}
            <div className="mt-6 space-y-4 sm:mt-8">
              <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0b1222] transition hover:border-emerald-400/35">
                <img
                  src={images.topRight}
                  alt="Pointing at a laptop screen during review"
                  className="h-44 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-48"
                />
              </div>
              <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0b1222] transition hover:border-emerald-400/35">
                <img
                  src={images.bottomRight}
                  alt="Server infrastructure hardware"
                  className="h-44 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-48"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}