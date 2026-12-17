"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "POS", href: "/pos", icon: "🛒" },
  { label: "POS Sales", href: "/pos/sales", icon: "🧾" },
];

export default function PosSidebar({ userRole }: { userRole: string }) {
  const pathname = usePathname();

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r bg-white lg:flex">
      <nav className="flex-1 space-y-1 p-3">
        <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase text-gray-400">Menu</p>
        {NAV_ITEMS.map((item) => {
          const active = item.href === "/pos" ? pathname === "/pos" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                active ? "bg-orange-50 text-orange-600" : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Sidebar footer */}
      <div className="border-t p-3">
        <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-sm font-semibold uppercase text-white">
            {userRole.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium capitalize">{userRole}</p>
            <p className="text-xs text-gray-400">Signed in</p>
          </div>
        </div>
        {/* TODO: apna logout route/action lagayein */}
        <button className="mt-2 w-full rounded-lg border border-gray-200 py-2 text-sm text-red-500 hover:bg-red-50">
          Logout
        </button>
        <p className="mt-3 text-center text-xs text-gray-400">© 2026 MyPOS · v1.0</p>
      </div>
    </aside>
  );
}
