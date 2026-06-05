"use client";

import { useState } from "react";

interface BikeImageProps {
  src: string;
  alt: string;
  brand: string;
  model: string;
  className?: string;
}

/**
 * Shows the remote photo, and on load error falls back to a clean
 * branded gradient placeholder with a motorcycle silhouette — so the
 * UI always looks professional even if an external image is missing.
 */
export function BikeImage({ src, alt, brand, model, className }: BikeImageProps) {
  const [failed, setFailed] = useState(false);

  // No source (or it failed to load) → show the clean branded placeholder.
  // Add a real photo URL to a motorcycle's `image` field in db.json to show it here.
  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-elevated via-surface to-base ${className ?? ""}`}
      >
        <div className="absolute inset-0 opacity-[0.12]">
          <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-brand-500 blur-2xl" />
          <div className="absolute -bottom-10 -left-6 h-44 w-44 rounded-full bg-blue-500 blur-2xl" />
        </div>
        <MotorcycleIcon className="relative h-20 w-20 text-brand-400/90" />
        <div className="relative mt-3 text-center">
          <div className="text-xs uppercase tracking-widest text-brand-300/80">
            {brand}
          </div>
          <div className="text-sm font-semibold text-content-soft">{model}</div>
        </div>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className ?? ""}`}
    />
  );
}

function MotorcycleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="5.5" cy="16.5" r="3.5" />
      <circle cx="18.5" cy="16.5" r="3.5" />
      <path d="M5.5 16.5h6l3-5h3.5" />
      <path d="M11.5 16.5 9 11h5l2 2.5" />
      <path d="M14 11l1.5-2.5H19" />
      <path d="M8.5 11H6.5l-1 2" />
    </svg>
  );
}
