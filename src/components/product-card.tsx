import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";
import { formatPrice } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#13101c] shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-purple-900/20">
      <div className="relative h-56 w-full">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="space-y-3 p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-[#8b5cf6]">
          {product.diopterRange}
        </p>
        <h3 className="text-xl font-semibold text-[#f5f5f5]">{product.name}</h3>
        <p className="text-sm text-[#a1a1aa]">{product.subtitle}</p>
        <div className="flex items-center justify-between pt-2">
          <p className="text-lg font-semibold text-[#f5f5f5]">{formatPrice(product.priceCents)}</p>
          <Link
            href={`/shop/${product.slug}`}
            className="rounded-full bg-[#7c3aed] px-4 py-2 text-sm font-medium text-white hover:bg-[#8b5cf6] transition-colors"
          >
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
