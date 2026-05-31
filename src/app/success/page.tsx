import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-4 py-16 text-center sm:px-6">
      <p className="rounded-full bg-emerald-900/30 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-400">
        Payment successful
      </p>
      <h1 className="text-3xl font-semibold tracking-tight text-[#f5f5f5] sm:text-4xl">
        Thank you for your order
      </h1>
      <p className="max-w-xl text-[#a1a1aa]">
        Your order is confirmed. You will receive a confirmation email from
        Stripe with receipt and order details shortly.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/shop"
          className="rounded-full bg-[#7c3aed] px-6 py-3 text-sm font-medium text-white hover:bg-[#8b5cf6] transition-colors"
        >
          Continue shopping
        </Link>
        <Link
          href="/"
          className="rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-[#f5f5f5] hover:border-[#7c3aed] hover:text-[#8b5cf6] transition-colors"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}
