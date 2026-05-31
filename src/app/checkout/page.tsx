import Link from "next/link";

export default function CheckoutPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-4 py-16 text-center sm:px-6">
      <p className="rounded-full bg-[#7c3aed]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#8b5cf6]">
        Secure checkout
      </p>
      <h1 className="text-3xl font-semibold tracking-tight text-[#f5f5f5] sm:text-4xl">
        Complete your order with Stripe
      </h1>
      <p className="max-w-xl text-[#a1a1aa]">
        Review your selections in cart, then continue to Stripe Checkout for a
        secure hosted payment flow.
      </p>
      <Link
        href="/cart"
        className="rounded-full bg-[#7c3aed] px-6 py-3 text-sm font-medium text-white hover:bg-[#8b5cf6] transition-colors"
      >
        Go to cart
      </Link>
    </div>
  );
}
