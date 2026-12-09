
import Link from "next/link";

export interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  slug: string;
}

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-xl border border-slate-700/70 bg-gradient-to-b from-[#111a2c] to-[#07101b] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/60 hover:shadow-lg sm:p-4">

      {/* Service Image */}
      <div className="mb-4 h-32 overflow-hidden rounded-lg bg-slate-800 sm:h-36">
        <img
          src={service.image}
          alt={service.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Service Title */}
      <h2 className="mb-2 text-base font-bold leading-snug text-white">
        {service.title}
      </h2>

      {/* Description */}
      <p className="mb-4 flex-grow text-xs leading-6 text-slate-400">
        {service.description}
      </p>

      {/* Service Tags */}
      <div className="mb-4 flex flex-wrap gap-2">
        {service.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 text-[10px] text-emerald-400"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Explore Link */}
      <Link
        href={`/services/${service.slug}`}
        className="mt-auto flex items-center justify-between gap-2 text-[10px] font-semibold text-emerald-400 hover:text-emerald-300"
      >
        <span>Explore {service.title} services</span>
        <span>→</span>
      </Link>

    </article>
  );
}
