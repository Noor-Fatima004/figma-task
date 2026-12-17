"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setCategory, setSearch } from "@/store/slices/posSlice";
import { POS_CATEGORIES } from "../data/mockData";

export default function CategoryTabs() {
  const dispatch = useAppDispatch();
  const active = useAppSelector((s) => s.pos.activeCategory);
  const search = useAppSelector((s) => s.pos.search);

  return (
    <div className="space-y-3">
      <input
        type="search"
        value={search}
        onChange={(e) => dispatch(setSearch(e.target.value))}
        placeholder="Search product or scan barcode..."
        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-orange-400"
      />
      <div className="flex gap-2 overflow-x-auto pb-1">
        {POS_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => dispatch(setCategory(cat))}
            className={`whitespace-nowrap rounded-lg border px-4 py-2 text-sm font-medium transition ${
              active === cat
                ? "border-orange-500 bg-orange-500 text-white"
                : "border-gray-200 bg-white text-gray-700 hover:border-orange-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
