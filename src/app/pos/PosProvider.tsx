"use client";

import { Provider } from "react-redux";
import { store } from "@/store"; // aapka existing store (src/store/index.ts)

export default function PosProvider({ children }: { children: React.ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}
