"use client";

import Link from "next/link";
import type { BlogPost } from "../../data/blogPosts";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#070b14] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-xl hover:shadow-emerald-950/30">
      {/* Top White Brand / Article Image Box */}
      <Link
        href={`/blog/${post.slug}`}
        className="relative flex h-52 w-full items-center justify-center overflow-hidden bg-white p-4 sm:h-56"
      >
        <img
          src={post.image || "/images/blog/synthbit.jpg"}
          alt={post.title}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Category Pill + Date */}
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-950/70 px-2.5 py-0.5 text-[10px] font-medium text-emerald-400">
            {post.category}
          </span>
          <span className="text-[11px] text-slate-400">{post.date}</span>
        </div>

        {/* Title */}
        <h3 className="mt-3 text-lg font-bold leading-snug text-white transition-colors duration-200 group-hover:text-emerald-400">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>

        {/* Read Time & Views */}
        <div className="mt-2 flex items-center gap-3.5 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1">
            <svg
              className="h-3.5 w-3.5 text-slate-500"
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
            <span>{post.readTime}</span>
          </span>

          {typeof post.views === "number" && (
            <span className="inline-flex items-center gap-1">
              <svg
                className="h-3.5 w-3.5 text-slate-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <span>{post.views} views</span>
            </span>
          )}
        </div>

        {/* Excerpt */}
        <p className="mt-3 line-clamp-3 flex-1 text-xs leading-relaxed text-slate-400">
          {post.excerpt}
        </p>

        {/* Bottom Author + Read Link */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-800/80 pt-3.5 text-xs">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/10 text-[10px] font-bold text-emerald-400">
              {post.author.charAt(0).toUpperCase()}
            </div>
            <span className="truncate text-[11px] font-medium text-slate-300">
              {post.author}
            </span>
          </div>

          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-white transition-colors hover:text-emerald-400"
          >
            <span className="max-w-[140px] truncate sm:max-w-[165px]">
              Read {post.title}
            </span>
            <span
              aria-hidden="true"
              className="text-emerald-400 transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}