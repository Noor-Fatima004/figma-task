import ProductGrid from "./_components/ProductGrid";
import Cart from "./_components/Cart";

export default function PosPage() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_380px]">
      <ProductGrid />
      <Cart />
    </div>
  );
}
