import { createSelector, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartLine, PosProduct, PosSale } from "@/app/pos/types";
import { MOCK_CUSTOMERS, MOCK_PRODUCTS, MOCK_SALES } from "@/app/pos/data/mockData";

type PosState = {
  products: PosProduct[];
  activeCategory: string;
  search: string;
  cart: CartLine[];
  customer: string;
  discountPercent: number;
  taxPercent: number;
  sales: PosSale[];
};

const initialState: PosState = {
  products: MOCK_PRODUCTS, // TODO: API se fill karna (createAsyncThunk / RTK Query)
  activeCategory: "All",
  search: "",
  cart: [],
  customer: MOCK_CUSTOMERS[0],
  discountPercent: 0,
  taxPercent: 5,
  sales: MOCK_SALES, // TODO: API se fill karna
};

const posSlice = createSlice({
  name: "pos",
  initialState,
  reducers: {
    setCategory(state, action: PayloadAction<string>) {
      state.activeCategory = action.payload;
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    setCustomer(state, action: PayloadAction<string>) {
      state.customer = action.payload;
    },
    setDiscountPercent(state, action: PayloadAction<number>) {
      state.discountPercent = Math.min(100, Math.max(0, action.payload || 0));
    },
    addToCart(state, action: PayloadAction<string>) {
      const product = state.products.find((p) => p.id === action.payload);
      if (!product) return;
      const line = state.cart.find((l) => l.productId === product.id);
      if (line) {
        if (line.quantity < product.stock) line.quantity += 1;
      } else if (product.stock > 0) {
        state.cart.push({
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          emoji: product.emoji,
        });
      }
    },
    incrementItem(state, action: PayloadAction<string>) {
      const line = state.cart.find((l) => l.productId === action.payload);
      const product = state.products.find((p) => p.id === action.payload);
      if (line && product && line.quantity < product.stock) line.quantity += 1;
    },
    decrementItem(state, action: PayloadAction<string>) {
      const line = state.cart.find((l) => l.productId === action.payload);
      if (!line) return;
      if (line.quantity > 1) line.quantity -= 1;
      else state.cart = state.cart.filter((l) => l.productId !== action.payload);
    },
    removeItem(state, action: PayloadAction<string>) {
      state.cart = state.cart.filter((l) => l.productId !== action.payload);
    },
    addSale(state, action: PayloadAction<PosSale>) {
      state.sales.unshift(action.payload);
    },
    clearCart(state) {
      state.cart = [];
      state.discountPercent = 0;
      state.customer = MOCK_CUSTOMERS[0];
    },
  },
});

export const {
  setCategory,
  setSearch,
  setCustomer,
  setDiscountPercent,
  addToCart,
  incrementItem,
  decrementItem,
  removeItem,
  addSale,
  clearCart,
} = posSlice.actions;

export default posSlice.reducer;

// ---- Selectors ----
type Root = { pos: PosState };

const selectPos = (s: Root) => s.pos;

export const selectFilteredProducts = createSelector([selectPos], ({ products, activeCategory, search }) => {
  const q = search.trim().toLowerCase();
  return products.filter(
    (p) => (activeCategory === "All" || p.category === activeCategory) && (!q || p.name.toLowerCase().includes(q)),
  );
});

export const selectCartTotals = createSelector([selectPos], ({ cart, discountPercent, taxPercent }) => {
  const subtotal = cart.reduce((sum, l) => sum + l.price * l.quantity, 0);
  const discount = (subtotal * discountPercent) / 100;
  const tax = ((subtotal - discount) * taxPercent) / 100;
  const total = subtotal - discount + tax;
  const itemCount = cart.reduce((sum, l) => sum + l.quantity, 0);
  return { subtotal, discount, tax, total, itemCount };
});
