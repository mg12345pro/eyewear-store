"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cart-store";

export function SiteHeader() {
  const itemCount = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0d0a14]/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="text-xl font-semibold tracking-tight text-[#f5f5f5]">
          LensCraft
        </Link>
        <nav className="flex items-center gap-4 text-sm text-[#a1a1aa] sm:gap-6">
          <Link href="/shop" className="hover:text-[#8b5cf6] transition-colors">
            Shop
          </Link>
          <Link href="/about" className="hover:text-[#8b5cf6] transition-colors">
            About
          </Link>
          <Link href="/contact" className="hover:text-[#8b5cf6] transition-colors">
            Contact
          </Link>
          <Link
            href="/cart"
            className="rounded-full border border-white/10 px-3 py-1.5 font-medium text-[#f5f5f5] hover:border-[#7c3aed] hover:text-[#8b5cf6] transition-colors"
          >
            Cart ({itemCount})
          </Link>
        </nav>
      </div>
    </header>
  );
}
