import React, { useEffect, useState } from "react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import Filters from "../components/Filters";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // build query string helper (adds a large limit to fetch all)
  const buildQueryString = (qObj) => {
    const q = new URLSearchParams(qObj);
    // request a big limit so the API returns all products (adjust if you expect >1000)
    if (!q.get("limit")) q.set("limit", "1000");
    return q.toString();
  };

  useEffect(() => {
    const controller = new AbortController();
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const qs = buildQueryString(query);
        const res = await api.get("/products?" + qs, { signal: controller.signal });
        // If your API returns an object { products: [...] } or array adjust accordingly
        const data = res.data.products ?? res.data ?? [];
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.name !== "CanceledError" && err.name !== "AbortError") {
          console.error(err);
          setError("Failed to fetch products.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();

    return () => {
      controller.abort();
    };
  }, [query]);

  return (
    <div>
      <Filters onChange={(next) => setQuery((prev) => ({ ...prev, ...next }))} />

      {loading && (
        <div style={{ padding: 20, textAlign: "center" }}>
          <strong>Loading products…</strong>
        </div>
      )}

      {error && (
        <div style={{ color: "red", padding: 12 }}>
          {error}
        </div>
      )}

      {!loading && products.length === 0 && (
        <div style={{ padding: 20 }}>No products found.</div>
      )}

      <div className="grid" style={{ opacity: loading ? 0.6 : 1 }}>
        {products.map((p) => (
          <ProductCard key={p._id || p.id} p={p} />
        ))}
      </div>
    </div>
  );
}
