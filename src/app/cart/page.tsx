"use client";

import Link from "next/link";
import { CheckoutButton } from "@/components/checkout-button";
import { formatPrice } from "@/lib/utils";
import { getCartProducts, getCartTotal, useCartStore } from "@/store/cart-store";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const cartProducts = getCartProducts(items);
  const total = getCartTotal(items);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-[#f5f5f5] sm:text-4xl">Your cart</h1>
        <p className="text-[#a1a1aa]">Review items before secure checkout.</p>
      </div>

      {cartProducts.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#13101c] p-8 text-center">
          <p className="text-[#a1a1aa]">Your cart is empty.</p>
          <Link
            href="/shop"
            className="mt-4 inline-block rounded-full bg-[#7c3aed] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#8b5cf6] transition-colors"
          >
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
          <div className="space-y-4">
            {cartProducts.map(({ product, quantity }) => (
              <article
                key={product.id}
                className="rounded-2xl border border-white/10 bg-[#13101c] p-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-[#f5f5f5]">{product.name}</h2>
                    <p className="text-sm text-[#a1a1aa]">{product.subtitle}</p>
                    <p className="mt-1 text-sm font-medium text-[#f5f5f5]">
                      {formatPrice(product.priceCents)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <label htmlFor={`qty-${product.id}`} className="text-sm text-[#a1a1aa]">
                      Qty
                    </label>
                    <input
                      id={`qty-${product.id}`}
                      type="number"
                      min={1}
                      value={quantity}
                      onChange={(event) =>
                        updateQuantity(product.id, Number(event.target.value))
                      }
                      className="w-20 rounded-lg border border-white/10 bg-[#1a1626] px-3 py-2 text-sm text-[#f5f5f5] focus:outline-none focus:ring-1 focus:ring-[#7c3aed]"
                    />
                    <button
                      type="button"
                      onClick={() => removeItem(product.id)}
                      className="text-sm font-medium text-rose-400 hover:text-rose-300 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <aside className="h-fit rounded-2xl border border-white/10 bg-[#13101c] p-6">
            <h2 className="text-lg font-semibold text-[#f5f5f5]">Order summary</h2>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="text-[#a1a1aa]">Subtotal</span>
              <span className="font-medium text-[#f5f5f5]">{formatPrice(total)}</span>
            </div>
            <p className="mt-2 text-xs text-[#a1a1aa]">
              Shipping and taxes are calculated in Stripe Checkout.
            </p>
            <div className="mt-5">
              <CheckoutButton />
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
