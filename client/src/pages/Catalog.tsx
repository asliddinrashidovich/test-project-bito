import React, { useState, useEffect } from "react";
import { productApi } from "../api";
import { useCartStore } from "../store/cartStore";
import type { Product } from "../types";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { Alert } from "../components/ui/Alert";

export const CatalogPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const addItem = useCartStore((s) => s.addItem);
  const cartItems = useCartStore((s) => s.items);

  console.log(cartItems);
  useEffect(() => {
    let cancelled = false;

    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");
      try {
        const data = await productApi.search({ search, page, limit: 4 });
        if (!cancelled) {
          setProducts(data.products);
          setTotalPages(data.totalPages);
        }
      } catch {
        if (!cancelled) setError("Failed to load products.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [search, page]); // bitta effect, ikki marta trigger yo'q

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1); // effectda emas, shu yerda
  };

  const getCartQty = (productId: string) =>
    cartItems.find((i) => i.productId === productId)?.quantity ?? 0;

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-gray-900">Product Catalog</h2>
        <div className="w-72">
          <Input
            placeholder="Search products..."
            value={search}
            onChange={handleSearchChange}
          />
        </div>
      </div>

      {error && <Alert type="error" message={error} />}

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="bg-gray-100 rounded-lg h-36 animate-pulse"
            />
          ))}
        </div>
      ) : products.length === 0 ? (
        <p className="text-gray-500 text-sm mt-8 text-center">
          No products found.
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
          {products.map((product) => {
            const inCart = getCartQty(product.id);
            const outOfStock = product.stock === 0;
            console.log(product.name, product.id);
            return (
              <div
                key={product.id}
                className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col gap-2"
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm leading-tight">
                    {product.name}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{product.sku}</p>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="font-semibold text-gray-900">
                    ${product.salePrice.toFixed(2)}
                  </span>
                  <span
                    className={`text-xs ${outOfStock ? "text-red-500" : "text-gray-400"}`}
                  >
                    {outOfStock ? "Out of stock" : `${product.stock} left`}
                  </span>
                </div>
                <Button
                  size="sm"
                  variant={inCart > 0 ? "secondary" : "primary"}
                  disabled={outOfStock}
                  onClick={() => addItem(product)}
                  className="w-full justify-center"
                >
                  {inCart > 0 ? `In cart (${inCart})` : "Add to cart"}
                </Button>
              </div>
            );
          })}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          <Button
            variant="secondary"
            size="sm"
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </Button>
          <span className="text-sm text-gray-600">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="secondary"
            size="sm"
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
};
