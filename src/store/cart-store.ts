"use client";

import { create } from "zustand";
import { products } from "@/data/products";
import { Product } from "@/types/product";

export type CartItem = {
  productId: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>((set) => ({
  items: [],
  addItem: (productId) =>
    set((state) => {
      const existing = state.items.find((item) => item.productId === productId);
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.productId === productId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        items: [...state.items, { productId, quantity: 1 }],
      };
    }),
  removeItem: (productId) =>
    set((state) => ({
      items: state.items.filter((item) => item.productId !== productId),
    })),
  updateQuantity: (productId, quantity) =>
    set((state) => ({
      items:
        quantity <= 0
          ? state.items.filter((item) => item.productId !== productId)
          : state.items.map((item) =>
              item.productId === productId ? { ...item, quantity } : item
            ),
    })),
  clear: () => set({ items: [] }),
}));

export const getCartProducts = (
  items: CartItem[]
): Array<{ product: Product; quantity: number }> =>
  items
    .map((item) => ({
      product: products.find((product) => product.id === item.productId),
      quantity: item.quantity,
    }))
    .filter(
      (entry): entry is { product: Product; quantity: number } =>
        entry.product !== undefined
    );

export const getCartTotal = (items: CartItem[]) =>
  getCartProducts(items).reduce(
    (sum, item) => sum + item.product.priceCents * item.quantity,
    0
  );