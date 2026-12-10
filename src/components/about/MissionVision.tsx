import { Target, Eye } from "lucide-react";
import { Reveal } from "./Reveal";

interface MissionVisionProps {
  missionText: string;
  visionText: string;
}

export function MissionVision({
  missionText,
  visionText,
}: MissionVisionProps) {
  return (
    <section className="mt-14 grid gap-7 md:grid-cols-2">
      <Reveal variant="fade-left" delay={100}>
        <div className="group h-full rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-[#092622] to-[#07141b] p-9 transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-400/45 hover:shadow-[0_12px_35px_rgba(16,185,129,0.12)] sm:p-10">
          <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 transition-transform duration-300 group-hover:scale-110">
            <Target className="h-5 w-5" />
          </div>
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            Our Mission
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {missionText}
          </p>
        </div>
      </Reveal>

      <Reveal variant="fade-right" delay={200}>
        <div className="group h-full rounded-2xl border border-blue-500/20 bg-gradient-to-br from-[#0b1a38] to-[#070e1d] p-9 transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-400/45 hover:shadow-[0_12px_35px_rgba(59,130,246,0.14)] sm:p-10">
          <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-blue-500/15 text-blue-400 transition-transform duration-300 group-hover:scale-110">
            <Eye className="h-5 w-5" />
          </div>
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            Our Vision
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {visionText}
          </p>
        </div>
      </Reveal>
    </section>
  );
}