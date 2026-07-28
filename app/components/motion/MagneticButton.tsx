"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { animate } from "motion";

interface MagneticButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
  strength?: number;
  external?: boolean;
}

export default function MagneticButton({
  href,
  children,
  className = "",
  strength = 0.35,
  external = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    animate(el, { x, y }, { type: "spring", stiffness: 300, damping: 20 });
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    animate(el, { x: 0, y: 0 }, { type: "spring", stiffness: 300, damping: 20 });
  };

  // internal routes go through next/link for client-side navigation, so the
  // persistent root layout (and its scoped GSAP context) survives the move;
  // external/tel/mailto links stay as plain anchors
  if (!external && href.startsWith("/")) {
    return (
      <Link ref={ref} href={href} className={className} onMouseMove={onMove} onMouseLeave={onLeave}>
        {children}
      </Link>
    );
  }

  return (
    <a
      ref={ref}
      href={href}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
    >
      {children}
    </a>
  );
}
