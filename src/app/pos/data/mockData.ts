import type { PosProduct, PosSale } from "../types";

// Random data — baad mein API se replace kar dena
export const POS_CATEGORIES = ["All", "Headset", "Shoes", "Mobiles", "Watches", "Laptops", "Appliance"] as const;

export const MOCK_PRODUCTS: PosProduct[] = [
  { id: "p1", name: "iPhone 14 64GB", category: "Mobiles", price: 15800, stock: 12, emoji: "📱" },
  { id: "p2", name: "Galaxy S23", category: "Mobiles", price: 13200, stock: 8, emoji: "📱" },
  { id: "p3", name: "Redmi Note 12", category: "Mobiles", price: 4200, stock: 20, emoji: "📱" },
  { id: "p4", name: "Running Shoes Pro", category: "Shoes", price: 2500, stock: 30, emoji: "👟" },
  { id: "p5", name: "Leather Boots", category: "Shoes", price: 3600, stock: 14, emoji: "🥾" },
  { id: "p6", name: "Casual Sneakers", category: "Shoes", price: 1900, stock: 25, emoji: "👟" },
  { id: "p7", name: "Smart Watch X2", category: "Watches", price: 5400, stock: 10, emoji: "⌚" },
  { id: "p8", name: "Classic Analog Watch", category: "Watches", price: 2800, stock: 16, emoji: "⌚" },
  { id: "p9", name: "Gaming Headset", category: "Headset", price: 3100, stock: 18, emoji: "🎧" },
  { id: "p10", name: "Wireless Earbuds", category: "Headset", price: 2200, stock: 40, emoji: "🎧" },
  { id: "p11", name: "MacBook Air M2", category: "Laptops", price: 32000, stock: 5, emoji: "💻" },
  { id: "p12", name: "Dell Inspiron 15", category: "Laptops", price: 21000, stock: 7, emoji: "💻" },
  { id: "p13", name: "Air Fryer 5L", category: "Appliance", price: 4800, stock: 9, emoji: "🍳" },
  { id: "p14", name: "Electric Kettle", category: "Appliance", price: 1500, stock: 22, emoji: "🫖" },
  { id: "p15", name: "Blender 600W", category: "Appliance", price: 2300, stock: 11, emoji: "🥤" },
  { id: "p16", name: "Bluetooth Speaker", category: "Headset", price: 1700, stock: 27, emoji: "🔊" },
];

export const MOCK_SALES: PosSale[] = [
  {
    id: "POS-1001", createdAt: "2026-10-24T09:12:00", customer: "Ali Khan", paymentMethod: "cash", cashierId: "1",
    items: [{ productId: "p1", name: "iPhone 14 64GB", price: 15800, quantity: 1 }],
    subtotal: 15800, discount: 0, tax: 790, total: 16590,
  },
  {
    id: "POS-1002", createdAt: "2026-10-24T09:48:00", customer: "Walk-in Customer", paymentMethod: "card", cashierId: "1",
    items: [
      { productId: "p4", name: "Running Shoes Pro", price: 2500, quantity: 2 },
      { productId: "p10", name: "Wireless Earbuds", price: 2200, quantity: 1 },
    ],
    subtotal: 7200, discount: 360, tax: 342, total: 7182,
  },
  {
    id: "POS-1003", createdAt: "2026-10-24T10:30:00", customer: "Sara Ahmed", paymentMethod: "online", cashierId: "1",
    items: [{ productId: "p11", name: "MacBook Air M2", price: 32000, quantity: 1 }],
    subtotal: 32000, discount: 0, tax: 1600, total: 33600,
  },
  {
    id: "POS-1004", createdAt: "2026-10-24T10:55:00", customer: "Usman Tariq", paymentMethod: "cash", cashierId: "1",
    items: [
      { productId: "p14", name: "Electric Kettle", price: 1500, quantity: 3 },
      { productId: "p8", name: "Classic Analog Watch", price: 2800, quantity: 1 },
    ],
    subtotal: 7300, discount: 0, tax: 365, total: 7665,
  },
];

export const MOCK_CUSTOMERS =["Walk-in Customer", "Ali Khan", "Sara Ahmed", "Usman Tariq"];
