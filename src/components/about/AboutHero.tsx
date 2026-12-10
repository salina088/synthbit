import { Reveal } from "./Reveal";

interface AboutHeroProps {
  badge?: string;
  titlePrefix?: string;
  highlightedBrand: string;
  subtitle: string;
}

export function AboutHero({
  badge = "Our Story",
  titlePrefix = "ABOUT",
  highlightedBrand,
  subtitle,
}: AboutHeroProps) {
  return (
    <section className="pt-16 pb-6 text-center">
      <Reveal variant="zoom-in" delay={0}>
        <span className="inline-block rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
          {badge}
        </span>
      </Reveal>

      <Reveal variant="fade-up" delay={100}>
        <h1 className="mt-6 text-5xl font-black tracking-tight text-white uppercase sm:text-6xl md:text-7xl">
          {titlePrefix}{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
            {highlightedBrand}
          </span>
        </h1>
      </Reveal>

      <Reveal variant="fade-up" delay={200}>
        <p className="mx-auto mt-5 max-w-2xl text-base text-slate-300 sm:text-lg">
          {subtitle}
        </p>
      </Reveal>

      <Reveal variant="fade-up" delay={300}>
        <div className="mt-10">
          <a
            href="#stats"
            className="inline-block animate-pulse text-[11px] font-semibold tracking-[0.25em] text-slate-400 uppercase transition hover:text-emerald-300"
          >
            Discover More
          </a>
        </div>
      </Reveal>
    </section>
  );
}