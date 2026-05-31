import Link from "next/link";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product-card";

export default function HomePage() {
  const featured = products.slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-20 px-4 py-12 sm:px-6 sm:py-16">
      <section className="grid items-center gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <p className="inline-block rounded-full bg-[#7c3aed]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#8b5cf6]">
            Adjustable lens technology
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-[#f5f5f5] sm:text-5xl">
            One pair of glasses. Your focus, instantly dialed in.
          </h1>
          <p className="max-w-xl text-lg text-[#a1a1aa]">
            LensCraft eyewear uses variable diopter optics so you can fine-tune
            each lens in seconds. Replace multiple readers with a single premium
            pair built for home, office, and travel.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="rounded-full bg-[#7c3aed] px-6 py-3 text-sm font-medium text-white hover:bg-[#8b5cf6] transition-colors"
            >
              Shop collection
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-[#f5f5f5] hover:border-[#7c3aed] hover:text-[#8b5cf6] transition-colors"
            >
              Learn the technology
            </Link>
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-[#13101c] p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-[#f5f5f5]">Why adjustable lenses?</h2>
          <ul className="mt-4 space-y-3 text-[#a1a1aa]">
            <li>• Variable diopter per eye for personalized clarity</li>
            <li>• One-pair-fits-many prescriptions for households</li>
            <li>• Travel-friendly alternative to carrying multiple readers</li>
            <li>• Premium frame quality with modern minimalist style</li>
          </ul>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-semibold tracking-tight text-[#f5f5f5] sm:text-3xl">
            Featured products
          </h2>
          <Link href="/shop" className="text-sm font-medium text-[#8b5cf6] hover:text-[#7c3aed] transition-colors">
            View all
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-[#13101c] p-8 shadow-sm ring-1 ring-white/10 sm:p-10">
        <h2 className="text-2xl font-semibold tracking-tight text-[#f5f5f5] sm:text-3xl">
          Built for real life, not just prescription labels
        </h2>
        <p className="mt-4 max-w-3xl text-[#a1a1aa]">
          Our brand began with a simple idea: vision changes throughout the day
          and across tasks. LensCraft combines optical engineering and elegant
          design to let you adapt in real time. From reading menus in dim
          restaurants to reviewing plans on a bright laptop, your focus should
          follow your life.
        </p>
      </section>
    </div>
  );
}
