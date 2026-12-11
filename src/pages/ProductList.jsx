import { useState } from "react";
import useDebounce from "../hooks/useDebounce.js";
import useFetch from "../hooks/useFetch.js";
import ProductCard from "../components/ProductCard.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

const API = "https://dummyjson.com/products";

export default function ProductList() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [retryKey, setRetryKey] = useState(0);

  // The API is only called after the user stops typing for 500ms
  const debouncedSearch = useDebounce(search.trim(), 500);

  // Category list for the dropdown (fetched once)
  const { data: categories } = useFetch(`${API}/categories`);

  /**
   * Build the request URL from the debounced search + selected category.
   * - A search term uses /search (the API cannot combine search and category,
   *   so the category is applied on the result below).
   * - Otherwise a category uses /category/:slug.
   * - Otherwise we load everything (limit=0 means "no limit" in dummyjson).
   * retryKey is a harmless extra query param that changes the URL on "Try again".
   */
  let url;
  if (debouncedSearch) {
    url = `${API}/search?q=${encodeURIComponent(debouncedSearch)}&limit=0`;
  } else if (category) {
    url = `${API}/category/${category}?limit=0`;
  } else {
    url = `${API}?limit=0`;
  }
  if (retryKey) url += `&retry=${retryKey}`;

  const { data, loading, error } = useFetch(url);

  let products = data?.products ?? [];
  if (debouncedSearch && category) {
    products = products.filter((p) => p.category === category);
  }

  // True while the user is typing but the debounce has not fired yet
  const isTyping = search.trim() !== debouncedSearch;

  return (
    <section>
      <div className="toolbar">
        <input
          type="search"
          placeholder="Search products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search products"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter by category"
        >
          <option value="">All categories</option>
          {(categories ?? []).map((c) => (
            <option key={c.slug} value={c.slug}>{c.name}</option>
          ))}
        </select>
      </div>

      {(loading || isTyping) && <Loader text="Loading products..." />}

      {error && !isTyping && (
        <ErrorMessage message={error} onRetry={() => setRetryKey((k) => k + 1)} />
      )}

      {!loading && !isTyping && !error && (
        <>
          <p className="muted small">{products.length} products</p>
          {products.length === 0 ? (
            <div className="state">
              <h3>No products found</h3>
              <p>Try a different search or category.</p>
            </div>
          ) : (
            <div className="grid">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
