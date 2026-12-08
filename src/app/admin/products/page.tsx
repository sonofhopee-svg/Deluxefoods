import { getProductsAdmin } from "@/lib/queries";
import ProductEditRow from "@/components/admin/product-edit-row";

export default async function AdminProductsPage() {
  const products = getProductsAdmin();

  return (
    <div className="text-cream">
      <h1 className="font-serif text-[28px]">Products</h1>
      <p className="mt-2 text-[13.5px] text-cream/50">
        {products.length} products. Edit price, stock and visibility inline — changes appear on
        the site immediately. Active products must stay priced and stocked accurately.
      </p>

      <div className="mt-8 space-y-3">
        {products.map((p) => (
          <ProductEditRow key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
