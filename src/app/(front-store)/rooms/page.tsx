"use client";

// Rakho: src/app/rooms/page.tsx

import Image from "next/image";
import Link from "next/link";
import { FiImage } from "react-icons/fi";
import { useGetStoreCategoriesQuery } from "@/store/storefrontApi";
import { ROOM_LIST } from "@/lib/roomKeys";

export default function RoomsPage() {
  // Hamesha 5 rooms dikhengi. Image category se aati hai (agar category bani ho).
  const { data: categories = [] } = useGetStoreCategoriesQuery();

  return (
    <main className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold text-[#1f1a17]">Shop by room</h1>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {ROOM_LIST.map((r) => {
          const src = categories.find((c) => c.key === r.key)?.imageUrl;
          return (
            <Link key={r.key} href={`/rooms/${r.key}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#f1ebe3]">
                {src ? (
                  <Image
                    src={src}
                    alt={r.label}
                    fill
                    unoptimized
                    sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <FiImage className="h-10 w-10 text-[#c9c0b6]" />
                  </div>
                )}
              </div>
              <p className="mt-3 text-center text-sm font-medium text-[#2b2420] transition-colors group-hover:text-[#a0643c]">
                {r.label}
              </p>
            </Link>
          );
        })}
      </div>
    </main>
  );
}