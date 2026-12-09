"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Training", href: "/training" },
  { name: "Blog", href: "/blog" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#060911]/95 text-white backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Brand Logo */}
        <Link href="/" className="flex flex-col leading-none">
          <span className="text-2xl font-black tracking-wider text-white">
            SYNTH<span className="text-emerald-400">B</span>IT
          </span>
          <span className="mt-0.5 text-[8px] tracking-[0.38em] text-gray-400">
            GROUP PVT. LTD.
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-7 text-sm font-medium md:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`transition-colors ${
                  isActive
                    ? "text-emerald-400"
                    : "text-gray-200 hover:text-emerald-400"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Get a Quote Button */}
        <Link
          href="/contact"
          className="rounded-md bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-emerald-400"
        >
          Get a Quote
        </Link>
      </nav>
    </header>
  );
}