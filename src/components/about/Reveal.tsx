"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

type AnimationVariant = "fade-up" | "fade-left" | "fade-right" | "zoom-in";

interface RevealProps {
  children: ReactNode;
  variant?: AnimationVariant;
  delay?: number;
  className?: string;
}

export function Reveal({
  children,
  variant = "fade-up",
  delay = 0,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenStyles: Record<AnimationVariant, string> = {
    "fade-up": "translate-y-7 opacity-0",
    "fade-left": "-translate-x-7 opacity-0",
    "fade-right": "translate-x-7 opacity-0",
    "zoom-in": "scale-95 opacity-0",
  };

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible
          ? "translate-x-0 translate-y-0 scale-100 opacity-100"
          : hiddenStyles[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}