"use client";

import { useMemo, useState } from "react";
import { useAppSelector } from "@/store/hooks";

const money = (n: number) => `Rs ${n.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;

const METHOD_STYLE: Record<string, string> = {
  cash: "bg-green-100 text-green-700",
  card: "bg-blue-100 text-blue-700",
  online: "bg-violet-100 text-violet-700",
};

export default function PosSalesPage() {
  const sales = useAppSelector((s) => s.pos.sales);
  const [query, setQuery] = useState("");

  const stats = useMemo(
    () => ({
      revenue: sales.reduce((sum, s) => sum + s.total, 0),
      orders: sales.length,
      items: sales.reduce((sum, s) => sum + s.items.reduce((n, i) => n + i.quantity, 0), 0),
    }),
    [sales],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sales;
    return sales.filter((s) => s.id?.toLowerCase().includes(q) || s.customer.toLowerCase().includes(q));
  }, [sales, query]);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">POS Sales</h1>

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Total Revenue" value={money(stats.revenue)} />
        <Stat label="Total Orders" value={String(stats.orders)} />
        <Stat label="Items Sold" value={String(stats.items)} />
      </div>

      <div className="rounded-xl border border-gray-200 bg-white">
        <div className="border-b p-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by order ID or customer..."
            className="w-full max-w-sm rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-orange-400"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Items</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-gray-400">
                    No sales found
                  </td>
                </tr>
              ) : (
                filtered.map((s) => (
                  <tr key={s.id} className="border-t">
                    <td className="px-4 py-3 font-medium">{s.id}</td>
                    <td className="px-4 py-3 text-gray-600">
                      {s.createdAt ? new Date(s.createdAt).toLocaleString() : "-"}
                    </td>
                    <td className="px-4 py-3">{s.customer}</td>
                    <td className="px-4 py-3 text-gray-600">
                      {s.items.map((i) => `${i.name} x${i.quantity}`).join(", ")}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${METHOD_STYLE[s.paymentMethod]}`}>
                        {s.paymentMethod}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold">{money(s.total)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-1 text-2xl font-bold">{value}</p>
    </div>
  );
}
