import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

const PRODUCT_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Data Analytics & Business Intelligence", href: "/services#data-analytics" },
  { label: "IT Consulting & Maintenance Support", href: "/services#it-consulting" },
  { label: "Graphic Design & Branding Solutions", href: "/services#graphic-design" },
  { label: "Cloud Computing & DevOps Solutions", href: "/services#cloud-devops" },
  { label: "AI & Machine Learning (AI/ML)", href: "/services#ai-ml" },
];

const COMPANY_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

const RESOURCES_LINKS = [
  { label: "Blog", href: "/blog" },
  { label: "Training", href: "/training" },
  { label: "Request Demo", href: "/contact?type=demo" },
  { label: "Get a Quote", href: "/contact?type=quote" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
];

export function Footer() {
  return (
    <footer className="w-full border-t border-slate-800/80 bg-[#04060D] text-white">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-10 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand, Description & Social Icons */}
          <div className="lg:col-span-4">
            <Link href="/" className="group inline-block">
              <div className="text-2xl font-black tracking-wider text-slate-100 transition-colors group-hover:text-white">
                SYNTH<span className="text-[#10B981]">B</span>IT
              </div>
              <div className="mt-0.5 text-[10px] font-semibold tracking-[0.28em] text-slate-400 uppercase">
                GROUP PVT. LTD.
              </div>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              Building high-performance software, secure infrastructure, and digital systems for
              ambitious businesses.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-800 bg-[#0D1220] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#10B981]/50 hover:text-[#10B981]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V22h3.3z" />
                </svg>
              </a>

              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-800 bg-[#0D1220] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#10B981]/50 hover:text-[#10B981]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-800 bg-[#0D1220] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#10B981]/50 hover:text-[#10B981]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5h3.38V8.5zM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94zM20.44 13.02c0-2.76-1.47-4.04-3.44-4.04-1.58 0-2.29.87-2.69 1.48V8.5h-3.38c.04.97 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.27-.66.87-1.35 1.89-1.35 1.33 0 1.87 1.02 1.87 2.51v5.86h3.38v-6.48z" />
                </svg>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-800 bg-[#0D1220] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#10B981]/50 hover:text-[#10B981]"
              >
                <svg
                  className="h-4 w-4 fill-none stroke-current"
                  viewBox="0 0 24 24"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                </svg>
              </a>
            </div>
          </div>

          {/* 4 Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h3 className="text-xs font-bold tracking-[0.16em] text-[#10B981] uppercase">
                Product
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                {PRODUCT_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="leading-snug transition-colors hover:text-[#10B981]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-[0.16em] text-[#10B981] uppercase">
                Company
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="leading-snug transition-colors hover:text-[#10B981]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-[0.16em] text-[#10B981] uppercase">
                Resources
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                {RESOURCES_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="leading-snug transition-colors hover:text-[#10B981]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-[0.16em] text-[#10B981] uppercase">
                Legal
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                {LEGAL_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="leading-snug transition-colors hover:text-[#10B981]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Location, Phone, Email & Copyright */}
        <div className="mt-14 border-t border-slate-800/80 pt-6">
          <div className="flex flex-col justify-between gap-4 text-xs text-slate-400 sm:text-sm lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2.5">
              <span className="inline-flex items-center gap-2 text-slate-300">
                <MapPin className="h-4 w-4 shrink-0 text-[#10B981]" strokeWidth={1.75} />
                Butwal-06, Amarpath Rupandehi
              </span>

              <a
                href="tel:+9779857086391"
                className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-[#10B981]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#10B981]" strokeWidth={1.75} />
                +977 9857086391
              </a>

              <a
                href="mailto:synthbitgroup@gmail.com"
                className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-[#10B981]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#10B981]" strokeWidth={1.75} />
                synthbitgroup@gmail.com
              </a>
            </div>

            <p className="text-xs text-slate-400">
              &copy; {new Date().getFullYear()} SynthBit Group Pvt. Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;