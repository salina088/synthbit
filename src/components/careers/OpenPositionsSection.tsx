'use client';

import React, { useMemo, useState } from 'react';
import { Briefcase, ChevronDown, Search } from 'lucide-react';
import { OPEN_POSITIONS, POSITION_DEPARTMENTS } from '../../data/carrersData';

export const OpenPositionsSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('All');

  const filteredPositions = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return OPEN_POSITIONS.filter((position) => {
      const matchesDepartment =
        selectedDepartment === 'All' || position.department === selectedDepartment;

      const matchesQuery =
        !normalizedQuery ||
        position.title.toLowerCase().includes(normalizedQuery) ||
        position.description.toLowerCase().includes(normalizedQuery);

      return matchesDepartment && matchesQuery;
    });
  }, [searchQuery, selectedDepartment]);

  return (
    <section className="w-full bg-[#0B101D] px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#10B981]/25 bg-[#0E2925] px-3.5 py-1 text-xs font-medium text-[#10B981]">
            Open Positions
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Join Our <span className="text-[#10B981]">Team</span>
          </h2>

          <p className="mt-2.5 text-sm text-slate-400 sm:text-base">
            Find your perfect role and help shape the future of technology
          </p>
        </div>

        {/* Search + Department Filter Bar */}
        <div className="mx-auto mt-10 flex max-w-5xl flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search positions by title or description..."
              aria-label="Search positions by title or description"
              className="w-full rounded-lg border border-[#232B3E] bg-[#0F1524] py-2.5 pr-4 pl-10 text-sm text-white placeholder-slate-400 transition-colors focus:border-[#10B981]/50 focus:outline-none"
            />
          </div>

          <div className="relative sm:w-44">
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              aria-label="Filter positions by department"
              className="w-full appearance-none rounded-lg border border-[#232B3E] bg-[#0F1524] py-2.5 pr-10 pl-4 text-sm text-white transition-colors focus:border-[#10B981]/50 focus:outline-none"
            >
              {POSITION_DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept} className="bg-[#0F1524] text-white">
                  {dept}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          </div>
        </div>

        {/* Empty State / Listings */}
        {filteredPositions.length === 0 ? (
          <div className="mt-14 flex flex-col items-center justify-center py-10 text-center">
            <Briefcase className="mb-4 h-11 w-11 text-slate-400" strokeWidth={1.6} />
            <h3 className="text-base font-bold text-white">No positions found</h3>
            <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">
              Try adjusting your search or filter to find what you&apos;re looking for.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredPositions.map((position) => (
              <div
                key={position.id}
                className="rounded-xl border border-[#232B3E] bg-[#0F1524] p-6 text-left transition-colors hover:border-[#10B981]/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#0E2925] px-3 py-0.5 text-xs font-medium text-[#10B981]">
                    {position.department}
                  </span>
                  <span className="text-xs text-slate-400">{position.type}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-white">{position.title}</h3>
                <p className="mt-1 text-xs text-slate-400">{position.location}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {position.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};