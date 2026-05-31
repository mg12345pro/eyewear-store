import { NextResponse } from "next/server";
import Stripe from "stripe";
import { products } from "@/data/products";

type CheckoutItem = {
  productId: string;
  quantity: number;
};

type CheckoutRequestBody = {
  items?: CheckoutItem[];
};

const getBaseUrl = () =>
  process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CheckoutRequestBody;
    const items = body.items ?? [];

    if (items.length === 0) {
      return NextResponse.json(
        { error: "Your cart is empty." },
        { status: 400 }
      );
    }

    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    const missingKey = !stripeSecretKey;
    if (missingKey) {
      return NextResponse.json(
        {
          error:
            "Stripe is not configured. Add STRIPE_SECRET_KEY to enable checkout.",
        },
        { status: 503 }
      );
    }

    const stripe = new Stripe(stripeSecretKey);

    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
    for (const item of items) {
      const product = products.find((entry) => entry.id === item.productId);
      if (!product || item.quantity <= 0) {
        continue;
      }
      lineItems.push({
        quantity: item.quantity,
        price_data: {
          currency: "usd",
          product_data: {
            name: product.name,
            description: product.subtitle,
          },
          unit_amount: product.priceCents,
        },
      });
    }

    if (lineItems.length === 0) {
      return NextResponse.json(
        { error: "No valid cart items were provided." },
        { status: 400 }
      );
    }

    const baseUrl = getBaseUrl();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      success_url: `${baseUrl}/success`,
      cancel_url: `${baseUrl}/cart`,
      billing_address_collection: "auto",
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Stripe did not return a checkout URL." },
        { status: 500 }
      );
    }

    return NextResponse.json({ url: session.url });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error creating checkout session." },
      { status: 500 }
    );
  }
}