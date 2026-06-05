"use client";

import { useCart } from "@/context/CartContext";

export function CartButton() {
  const { count, openCart } = useCart();

  return (
    <button
      onClick={openCart}
      className="btn-outline relative px-2.5 py-1.5"
      aria-label="Open cart"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
      </svg>
      {count > 0 && (
        <span className="absolute -top-1.5 -end-1.5 grid h-5 min-w-[1.25rem] place-items-center rounded-full bg-brand-500 px-1 text-[11px] font-bold text-white">
          {count}
        </span>
      )}
    </button>
  );
}
