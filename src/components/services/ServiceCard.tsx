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
    <div className="group flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#070d19] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-500/5">
      <div>
        {/* Rectangular Image Box */}
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#0d1526]">
          <img
            src={service.image}
            alt={service.title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </div>

        {/* Title */}
        <h3 className="mt-5 text-lg font-bold leading-snug text-white">
          {service.title}
        </h3>

        {/* Description */}
        <p className="mt-2.5 text-xs leading-relaxed text-slate-400 sm:text-[13px]">
          {service.description}
        </p>
      </div>

      {/* Bottom Tags & Link */}
      <div className="mt-6">
        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-emerald-500/15 px-3 py-1 text-[10px] font-medium text-emerald-400"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Explore Link */}
        <Link
          href={`/services/${service.slug}`}
          className="mt-4 inline-flex items-center justify-between gap-2 text-xs font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
        >
          <span>Explore {service.title} services</span>
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
      </div>
    </div>
  );
}