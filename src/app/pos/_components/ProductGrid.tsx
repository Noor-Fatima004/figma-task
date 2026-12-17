"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToCart, selectFilteredProducts } from "@/store/slices/posSlice";
import CategoryTabs from "./CategoryTabs";

export default function ProductGrid() {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectFilteredProducts);
  const cart = useAppSelector((s) => s.pos.cart);

  return (
    <section className="space-y-4">
      <CategoryTabs />

      {products.length === 0 ? (
        <p className="rounded-lg bg-white p-8 text-center text-sm text-gray-500">No products found</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
          {products.map((p) => {
            const inCart = cart.find((l) => l.productId === p.id)?.quantity ?? 0;
            const outOfStock = p.stock === 0;
            return (
              <button
                key={p.id}
                disabled={outOfStock}
                onClick={() => dispatch(addToCart(p.id))}
                className={`relative rounded-xl border bg-white p-3 text-left transition hover:shadow-md disabled:opacity-50 ${
                  inCart > 0 ? "border-orange-400" : "border-gray-200"
                }`}
              >
                {inCart > 0 && (
                  <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-xs font-semibold text-white">
                    {inCart}
                  </span>
                )}
                <div className="mb-3 flex h-24 items-center justify-center rounded-lg bg-gray-50 text-5xl">
                  {p.emoji}
                </div>
                <p className="text-xs text-gray-500">{p.category}</p>
                <p className="line-clamp-1 text-sm font-semibold text-gray-900">{p.name}</p>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-sm font-bold text-orange-600">Rs {p.price.toLocaleString()}</span>
                  <span className="text-xs text-gray-400">{outOfStock ? "Out of stock" : `${p.stock} left`}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
