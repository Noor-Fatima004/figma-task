"use client";

import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addSale, clearCart, selectCartTotals } from "@/store/slices/posSlice";
import type { PosPaymentMethod, PosSale } from "../types";

const METHODS: { id: PosPaymentMethod; label: string }[] = [
  { id: "cash", label: "Cash" },
  { id: "card", label: "Card" },
  { id: "online", label: "Online" },
];

export default function PaymentModal({ total, onClose }: { total: number; onClose: () => void }) {
  const dispatch = useAppDispatch();
  const { cart, customer } = useAppSelector((s) => s.pos);
  const totals = useAppSelector(selectCartTotals);
  const [method, setMethod] = useState<PosPaymentMethod>("cash");
  const [received, setReceived] = useState<number>(Math.ceil(total));
  const [done, setDone] = useState(false);

  const change = method === "cash" ? Math.max(0, received - total) : 0;
  const canPay = method !== "cash" || received >= total;

  function confirm() {
    const sale: PosSale = {
      id: `POS-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      items: cart.map((l) => ({ productId: l.productId, name: l.name, price: l.price, quantity: l.quantity })),
      subtotal: totals.subtotal,
      discount: totals.discount,
      tax: totals.tax,
      total: totals.total,
      paymentMethod: method,
      customer,
      cashierId: "", // TODO: logged-in user ki id
    };
    // TODO: yahan apni API call lagao: await fetch("/api/pos/sales", { method: "POST", body: JSON.stringify(sale) })
    dispatch(addSale(sale));
    setDone(true);
    dispatch(clearCart());
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl">
        {done ? (
          <div className="space-y-4 text-center">
            <div className="text-5xl">✅</div>
            <p className="font-semibold">Sale completed</p>
            <button onClick={onClose} className="w-full rounded-lg bg-orange-500 py-2.5 text-white">
              New sale
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Payment</h3>
            <p className="text-2xl font-bold text-orange-600">Rs {total.toLocaleString()}</p>

            <div className="grid grid-cols-3 gap-2">
              {METHODS.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMethod(m.id)}
                  className={`rounded-lg border py-2 text-sm ${
                    method === m.id ? "border-orange-500 bg-orange-50 text-orange-600" : "border-gray-200"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {method === "cash" && (
              <div className="space-y-2">
                <label className="block text-xs text-gray-500">Amount received</label>
                <input
                  type="number"
                  value={received}
                  onChange={(e) => setReceived(Number(e.target.value))}
                  className="w-full rounded-lg border px-3 py-2"
                />
                <p className="text-sm text-gray-600">Change: Rs {change.toLocaleString()}</p>
              </div>
            )}

            <div className="flex gap-2">
              <button onClick={onClose} className="flex-1 rounded-lg border py-2.5">
                Cancel
              </button>
              <button
                onClick={confirm}
                disabled={!canPay}
                className="flex-1 rounded-lg bg-orange-500 py-2.5 text-white disabled:bg-gray-300"
              >
                Confirm
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
