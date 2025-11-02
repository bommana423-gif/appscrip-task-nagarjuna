import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { Helmet } from "react-helmet";
import Header from "./components/Header";
import Filters from "./components/Filters";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";
import Pagination from "./components/Pagination";

const ITEMS_PER_PAGE = 9;

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // UI state
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 1000]); // [min, max]
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
        // set a sensible default range based on data
        const prices = res.data.map((p) => p.price);
        const min = Math.floor(Math.min(...prices));
        const max = Math.ceil(Math.max(...prices));
        setPriceRange([min, max]);
      })
      .catch((err) => setError(err.message || "Error fetching products"))
      .finally(() => setLoading(false));
  }, []);

  // derive categories
  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category));
    return ["all", ...Array.from(set)];
  }, [products]);

  // Compute filtered products
  const filtered = useMemo(() => {
    const [minPrice, maxPrice] = priceRange;
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (p.price < minPrice || p.price > maxPrice) return false;
      if (q && !(`${p.title} ${p.description}`.toLowerCase().includes(q))) return false;
      return true;
    });
  }, [products, search, category, priceRange]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  useEffect(() => {
    // clamp current page if filters change
    if (currentPage > totalPages) setCurrentPage(1);
  }, [totalPages, currentPage]);

  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const pageItems = filtered.slice(start, start + ITEMS_PER_PAGE);

  // Price slider helper bounds for UI - compute min/max from data
  const priceBounds = useMemo(() => {
    if (!products.length) return [0, 1000];
    const prices = products.map((p) => p.price);
    return [Math.floor(Math.min(...prices)), Math.ceil(Math.max(...prices))];
  }, [products]);

  if (loading) return <div className="center">Loading products…</div>;
  if (error) return <div className="center">Error: {error}</div>;

  return (
    <div>
      <Helmet>
        <title>Product Listing | Demo PLP</title>
        <meta
          name="description"
          content="Browse products. Use filters to refine category, price range and search by name."
        />
      </Helmet>

      <Header
        search={search}
        setSearch={(s) => {
          setSearch(s);
          setCurrentPage(1);
        }}
      />

      <main className="container">
        <aside className="sidebar" aria-label="Filters">
          <Filters
            categories={categories}
            selectedCategory={category}
            onCategoryChange={(c) => {
              setCategory(c);
              setCurrentPage(1);
            }}
            priceBounds={priceBounds}
            priceRange={priceRange}
            onPriceChange={(range) => {
              setPriceRange(range);
              setCurrentPage(1);
            }}
          />
        </aside>

        <section className="content" aria-label="Product grid">
          <div className="toolbar">
            <div className="results">
              Showing {filtered.length} result{filtered.length !== 1 ? "s" : ""}
            </div>
          </div>

          <ProductGrid products={pageItems} />

          <Pagination
            current={currentPage}
            total={totalPages}
            onChange={(p) => setCurrentPage(p)}
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
