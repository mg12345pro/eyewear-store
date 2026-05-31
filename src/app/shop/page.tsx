import { ProductCard } from "@/components/product-card";
import { products } from "@/data/products";

export default function ShopPage() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#8b5cf6]">
          Shop
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#f5f5f5] sm:text-4xl">
          Adjustable-lens collection
        </h1>
        <p className="max-w-2xl text-[#a1a1aa]">
          Choose from premium frames engineered with variable diopter optics.
          Every model supports fast focus adjustments for reading, screens, and
          everyday precision.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
