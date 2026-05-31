"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cart-store";

type CheckoutResponse = {
  url?: string;
  error?: string;
};

export function CheckoutButton() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const clear = useCartStore((state) => state.clear);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const disabled = useMemo(() => items.length === 0 || loading, [items.length, loading]);

  return (
    <div className="space-y-3">
      <button
        type="button"
        disabled={disabled}
        onClick={async () => {
          setLoading(true);
          setError(null);
          try {
            const response = await fetch("/api/checkout", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ items }),
            });
            const data = (await response.json()) as CheckoutResponse;
            if (!response.ok) {
              setError(data.error ?? "Unable to start checkout.");
              setLoading(false);
              return;
            }
            clear();
            if (data.url) {
              router.push(data.url);
            }
          } catch {
            setError("Network error. Please try again.");
            setLoading(false);
          }
        }}
        className="w-full rounded-full bg-[#7c3aed] px-6 py-3 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50 hover:bg-[#8b5cf6] transition-colors"
      >
        {loading ? "Redirecting..." : "Proceed to checkout"}
      </button>
      {error ? <p className="text-sm text-rose-400">{error}</p> : null}
    </div>
  );
}
