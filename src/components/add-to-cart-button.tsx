"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cart-store";

type AddToCartButtonProps = {
  productId: string;
};

export function AddToCartButton({ productId }: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);
  const [timerId, setTimerId] = useState<ReturnType<typeof setTimeout> | null>(
    null
  );

  return (
    <button
      type="button"
      onClick={() => {
        if (timerId) {
          clearTimeout(timerId);
        }
        addItem(productId);
        setAdded(true);
        const nextTimer = setTimeout(() => setAdded(false), 1200);
        setTimerId(nextTimer);
      }}
      className="w-full rounded-full bg-[#7c3aed] px-5 py-3 text-sm font-medium text-white hover:bg-[#8b5cf6] transition-colors"
    >
      {added ? "Added to cart" : "Add to cart"}
    </button>
  );
}
