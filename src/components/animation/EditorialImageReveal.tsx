"use client";

import React, { useEffect, useRef, useState } from "react";
import { resolveAssetPath } from "@/lib/assets";
import { getGsap } from "@/lib/gsap";

interface EditorialImageRevealProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  priority?: boolean;
  caption?: string;
}

export function EditorialImageReveal({
  src,
  fallbackSrc = "/assets/images/placeholders/dark-landscape.svg",
  alt,
  className = "",
  imgClassName = "",
  aspectClassName = "aspect-[4/5]",
  priority = false,
  caption,
}: EditorialImageRevealProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const preResolved = resolveAssetPath(src, fallbackSrc);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const resolvedSrc = failedSrc === preResolved ? fallbackSrc : preResolved;

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const img = imgRef.current;
    if (!wrapper || !img) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { scale: 1.09 },
        {
          scale: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: wrapper,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, wrapper);

    return () => ctx.revert();
  }, []);

  return (
    <figure className={`group ${className}`}>
      <div
        ref={wrapperRef}
        className={`relative w-full overflow-hidden rounded-2xl bg-[#1A1C1A] ${aspectClassName}`}
      >
        <img
          ref={imgRef}
          src={resolvedSrc}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => {
            if (resolvedSrc !== fallbackSrc) {
              setFailedSrc(preResolved);
            }
          }}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${imgClassName}`}
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs tracking-wide text-current/70">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
