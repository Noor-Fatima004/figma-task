export type PosSaleItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
};

export type PosPaymentMethod = "cash" | "card" | "online";

export type PosSale = {
  id?: string;
  items: PosSaleItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  paymentMethod: PosPaymentMethod;
  customer: string;
  cashierId: string;
  createdAt?: string;
};

export type PosProduct = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  emoji: string;
};

export type CartLine = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  emoji: string;
};
