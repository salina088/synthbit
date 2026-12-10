"use client";

import { useState } from "react";
import Link from "next/link";

export interface TrainingProgram {
  id: number;
  title: string;
  description: string;
  moreDetails?: string;
  level: string;
  hours: string;
  students: string;
  rating: string;
  image: string;
  slug: string;
}

interface ProgramCardProps {
  program: TrainingProgram;
}

export default function ProgramCard({ program }: ProgramCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="group flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#080d1a] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-500/5">
      <div>
        {/* Rectangular Image Box with Level Badge */}
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#0d1526]">
          <img
            src={program.image}
            alt={program.title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
          <span className="absolute right-3 top-3 rounded-full bg-emerald-500 px-3 py-0.5 text-[11px] font-semibold lowercase text-white shadow-md">
            {program.level}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-5 text-lg font-bold leading-snug text-white">
          {program.title}
        </h3>

        {/* Description */}
        <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-400 sm:text-[13px]">
          {program.description}
        </p>
      </div>

      {/* Bottom Divider, Stats Row, See More & Enroll Button */}
      <div className="mt-6">
        <div className="border-t border-slate-800/80 pt-4">
          {/* Hours, Students & Rating */}
          <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400">
            {/* Hours */}
            <span className="inline-flex items-center gap-1.5">
              <svg
                className="h-3.5 w-3.5 text-emerald-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>{program.hours}</span>
            </span>

            {/* Students */}
            <span className="inline-flex items-center gap-1.5">
              <svg
                className="h-3.5 w-3.5 text-emerald-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              <span>{program.students}</span>
            </span>

            {/* Rating */}
            <span className="inline-flex items-center gap-1.5">
              <svg
                className="h-3.5 w-3.5 text-amber-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <span>{program.rating}</span>
            </span>
          </div>

          {/* See more toggle */}
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-slate-300 transition hover:text-emerald-400"
          >
            <span>{expanded ? "See less" : "See more"}</span>
            <span
              aria-hidden="true"
              className={`transition-transform duration-200 ${
                expanded ? "rotate-180" : ""
              }`}
            >
              ⌄
            </span>
          </button>

          {expanded && program.moreDetails && (
            <p className="mt-2 rounded-lg bg-[#0d1526] p-2.5 text-[11px] leading-relaxed text-slate-300">
              {program.moreDetails}
            </p>
          )}
        </div>

        {/* Full-Width Enroll Now Button */}
        <Link
          href={`/training/${program.slug}`}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#05b36b] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#049e5e]"
        >
          <span>Enroll Now</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}