"use client";

import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  clearCart,
  decrementItem,
  incrementItem,
  removeItem,
  selectCartTotals,
  setCustomer,
  setDiscountPercent,
} from "@/store/slices/posSlice";
import { MOCK_CUSTOMERS } from "../data/mockData";
import PaymentModal from "./PaymentModal";

const money = (n: number) => `Rs ${n.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;

export default function Cart() {
  const dispatch = useAppDispatch();
  const { cart, customer, discountPercent, taxPercent } = useAppSelector((s) => s.pos);
  const totals = useAppSelector(selectCartTotals);
  const [payOpen, setPayOpen] = useState(false);

  return (
    <aside className="flex h-[calc(100vh-6rem)] flex-col rounded-xl border border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b px-4 py-3">
        <h2 className="text-base font-semibold">Order Details</h2>
        <button
          onClick={() => dispatch(clearCart())}
          disabled={cart.length === 0}
          className="text-sm text-red-500 disabled:text-gray-300"
        >
          Clear all
        </button>
      </div>

      <div className="border-b px-4 py-3">
        <label className="mb-1 block text-xs text-gray-500">Customer</label>
        <select
          value={customer}
          onChange={(e) => dispatch(setCustomer(e.target.value))}
          className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
        >
          {MOCK_CUSTOMERS.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
        {cart.length === 0 ? (
          <p className="mt-10 text-center text-sm text-gray-400">Cart is empty. Click a product to add.</p>
        ) : (
          cart.map((l) => (
            <div key={l.productId} className="flex items-center gap-3 rounded-lg border border-gray-100 p-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-50 text-2xl">{l.emoji}</div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{l.name}</p>
                <p className="text-xs text-orange-600">{money(l.price)}</p>
                <div className="mt-1 flex items-center gap-2">
                  <button
                    onClick={() => dispatch(decrementItem(l.productId))}
                    className="h-6 w-6 rounded border text-sm"
                  >
                    −
                  </button>
                  <span className="w-6 text-center text-sm">{l.quantity}</span>
                  <button
                    onClick={() => dispatch(incrementItem(l.productId))}
                    className="h-6 w-6 rounded border text-sm"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-sm font-semibold">{money(l.price * l.quantity)}</span>
                <button onClick={() => dispatch(removeItem(l.productId))} className="text-xs text-red-500">
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="space-y-2 border-t px-4 py-3 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Discount (%)</span>
          <input
            type="number"
            min={0}
            max={100}
            value={discountPercent}
            onChange={(e) => dispatch(setDiscountPercent(Number(e.target.value)))}
            className="w-20 rounded border px-2 py-1 text-right"
          />
        </div>
        <Row label="Items" value={String(totals.itemCount)} />
        <Row label="Subtotal" value={money(totals.subtotal)} />
        <Row label="Discount" value={`- ${money(totals.discount)}`} />
        <Row label={`Tax (${taxPercent}%)`} value={money(totals.tax)} />
        <div className="flex justify-between border-t pt-2 text-base font-bold">
          <span>Total</span>
          <span>{money(totals.total)}</span>
        </div>
        <button
          disabled={cart.length === 0}
          onClick={() => setPayOpen(true)}
          className="mt-2 w-full rounded-lg bg-orange-500 py-3 font-semibold text-white disabled:bg-gray-300"
        >
          Pay {money(totals.total)}
        </button>
      </div>

      {payOpen && <PaymentModal total={totals.total} onClose={() => setPayOpen(false)} />}
    </aside>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-gray-600">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
