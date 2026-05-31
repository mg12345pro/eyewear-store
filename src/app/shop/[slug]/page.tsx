import Image from "next/image";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { getProductBySlug } from "@/data/products";
import { formatPrice } from "@/lib/utils";

type ProductDetailProps = {
  params: {
    slug: string;
  };
};

export default function ProductDetailPage({ params }: ProductDetailProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      <section className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="relative h-80 overflow-hidden rounded-3xl border border-white/10 bg-[#13101c] sm:h-[26rem]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {product.gallery.map((imageUrl, index) => (
              <div
                key={imageUrl}
                className="relative h-24 overflow-hidden rounded-xl border border-white/10 bg-[#13101c] sm:h-28"
              >
                <Image
                  src={imageUrl}
                  alt={`${product.name} gallery ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 33vw, 16vw"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#8b5cf6]">
            {product.diopterRange}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-[#f5f5f5] sm:text-4xl">
            {product.name}
          </h1>
          <p className="text-lg text-[#a1a1aa]">{product.subtitle}</p>
          <p className="text-[#a1a1aa]">{product.description}</p>
          <p className="text-2xl font-semibold text-[#f5f5f5]">{formatPrice(product.priceCents)}</p>
          <AddToCartButton productId={product.id} />

          <div className="rounded-2xl border border-white/10 bg-[#13101c] p-6">
            <h2 className="text-lg font-semibold text-[#f5f5f5]">Lens-adjustment explainer</h2>
            <p className="mt-3 text-sm text-[#a1a1aa]">
              Turn each side dial to increase or decrease lens power until text
              snaps into focus. Independent left/right tuning helps align each
              eye naturally, so one frame adapts across tasks and environments.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-[#f5f5f5]">Key features</h3>
            <ul className="space-y-2 text-sm text-[#a1a1aa]">
              {product.features.map((feature) => (
                <li key={feature}>• {feature}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
