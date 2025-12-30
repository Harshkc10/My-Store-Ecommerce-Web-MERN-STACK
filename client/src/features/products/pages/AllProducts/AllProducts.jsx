import React, { useEffect, useMemo, useState } from "react";
import "./AllProducts.css";
import axios from "axios";

import { toast } from "react-toastify";


export default function AllProducts() {
  
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
 
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [sortBy, setSortBy] = useState("newest"); 
  const [viewMode, setViewMode] = useState("grid"); 
  const [inStockOnly, setInStockOnly] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const baseImageUrl = "http://localhost:5000";
  
  const [page, setPage] = useState(1);
  const [perPage] = useState(12);

  
  const [quickView, setQuickView] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get("http://localhost:5000/api/product");
        setProducts(response.data); 
        setItems(Array.isArray(response.data) ? response.data : []); 
        setPage(1);
        console.log(response.data); 
      } catch (err) {
        console.error("Failed to fetch products", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const categories = useMemo(() => {
    const s = new Set(products.map((p) => p.Category).filter(Boolean));
    return ["All", ...Array.from(s)];
  }, [products]);

  const brands = useMemo(() => {
    const s = new Set(products.map((p) => p.Brand).filter(Boolean));
    return ["All", ...Array.from(s)];
  }, [products]);

  // filter + sort pipeline
  const filtered = useMemo(() => {
    if (loading) return [];
    let res = items.slice();

    // search
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      res = res.filter(
        (p) =>
          (p.Name || "").toLowerCase().includes(q) ||
          (p.ShortDescription || "").toLowerCase().includes(q)
      );
    }

    if (category !== "All") res = res.filter((p) => p.Category === category);
    if (brand !== "All") res = res.filter((p) => p.Brand === brand);
    if (inStockOnly) res = res.filter((p) => Number(p.Stock || 0) > 0);

    // price range
    const min = minPrice === "" ? -Infinity : Number(minPrice);
    const max = maxPrice === "" ? Infinity : Number(maxPrice);
    res = res.filter((p) => {
      const price = p.DiscountPrice ?? p.Price ?? 0;
      return price >= min && price <= max;
    });

    // sorting
    switch (sortBy) {
      case "lowToHigh":
        res.sort(
          (a, b) => (a.DiscountPrice ?? a.Price) - (b.DiscountPrice ?? b.Price)
        );
        break;
      case "highToLow":
        res.sort(
          (a, b) => (b.DiscountPrice ?? b.Price) - (a.DiscountPrice ?? a.Price)
        );
        break;
      case "popular":
        
        res.sort((a, b) => (a.Stock ?? 0) - (b.Stock ?? 0));
        break;
      case "newest":
      default:
        res.sort((a, b) => new Date(b.CreatedAt) - new Date(a.CreatedAt));
        break;
    }

    return res;
  }, [
    items,
    query,
    category,
    brand,
    inStockOnly,
    minPrice,
    maxPrice,
    sortBy,
    loading,
  ]);

  // pagination
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [totalPages, page]);

  // helpers
  const fmt = (n) =>
    n == null ? "-" : "₹" + Number(n).toLocaleString("en-IN");
  const discountPercent = (p) => {
    if (!p || !p.Price || !p.DiscountPrice) return null;
    return Math.round(((p.Price - p.DiscountPrice) / p.Price) * 100);
  };
  const handleAddToCart = async (id) => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.post(
        `http://localhost:5000/api/cart`,
        { productId: id, quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("✅ Product added to cart!");
      return res.data;
    } catch (err) {
      console.error("Cart error:", err.response || err.message);

      if (err.response?.status === 400) {
        toast.info("ℹ️ Product already in cart!");
      } else if (err.response?.status === 401) {
        toast.error("🔑 Please login to add items to cart.");
      } else {
        toast.error("❌ Failed to add product to cart.");
      }

      throw err.response?.data || "Error adding to cart";
    }
  };
  // Reset filters helper
  const resetFilters = () => {
    setQuery("");
    setCategory("All");
    setBrand("All");
    setMinPrice("");
    setMaxPrice("");
    setInStockOnly(false);
    setSortBy("newest");
  };

  return (
    <div className="pp-container">
      <header className="pp-header">
        <div>
          <h1 className="pp-title">All Products</h1>
        </div>
      </header>

      <div className="pp-filterbar">
        <div className="pp-filter-left">
          <input
            className="pp-search"
            placeholder="Search product name or description..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <select
            className="pp-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            className="pp-select"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
          >
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div className="pp-filter-right">
          <select
            className="pp-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Newest</option>
            <option value="lowToHigh">Price: Low → High</option>
            <option value="highToLow">Price: High → Low</option>
            <option value="popular">Most Popular</option>
          </select>

          <label className="pp-instock">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
            />
            In stock
          </label>

          <div className="pp-viewtoggle">
            <button
              className={viewMode === "grid" ? "active" : ""}
              onClick={() => setViewMode("grid")}
            >
              Grid
            </button>
            <button
              className={viewMode === "list" ? "active" : ""}
              onClick={() => setViewMode("list")}
            >
              List
            </button>
          </div>
          <div>
            <button className="btn-primary" onClick={resetFilters}>
              Reset filters
            </button>
          </div>
        </div>
      </div>

      <main className="pp-main">
        <aside className="pp-sidebar">
          <div className="pp-card">
            <h4>Quick Picks</h4>
            <div className="pp-chips">
              <button
                onClick={() => {
                  setMinPrice("");
                  setMaxPrice(10000);
                }}
              >
                Under ₹10k
              </button>
              <button
                onClick={() => {
                  setMinPrice("");
                  setMaxPrice(15000);
                }}
              >
                Under ₹15k
              </button>
              <button
                onClick={() => {
                  setMinPrice("");
                  setMaxPrice(25000);
                }}
              >
                Under ₹25k
              </button>
              <button
                onClick={() => {
                  setMinPrice(25000);
                  setMaxPrice(60000);
                }}
              >
                ₹25k–₹60k
              </button>
              <button
                onClick={() => {
                  setMinPrice(60000);
                  setMaxPrice("");
                }}
              >
                Above ₹60k
              </button>
            </div>
          </div>

          <div className="pp-card">
            <h4>Presets</h4>
            <button
              className="pp-link"
              onClick={() => {
                resetFilters();
                setSortBy("lowToHigh");
              }}
            >
              Best price first
            </button>
            <button
              className="pp-link"
              onClick={() => {
                resetFilters();
                setSortBy("newest");
              }}
            >
              Newest arrivals
            </button>
          </div>
        </aside>

        <section className={`pp-list ${viewMode === "list" ? "list" : "grid"}`}>
          {loading ? (
            <div className="pp-loading">Loading products…</div>
          ) : pageItems.length === 0 ? (
            <div className="pp-empty">
              <h3>No products match your filters</h3>
              <button className="btn-primary" onClick={resetFilters}>
                Reset filters
              </button>
            </div>
          ) : (
            <>
              {pageItems.map((p) => (
                <article key={p._id} className="pp-product">
                  <div className="pp-thumb">
                    <img src={`${baseImageUrl}${p.ImageUrl}`} alt={p.Name} />
                    {p.DiscountPrice && (
                      <div className="pp-badge">{discountPercent(p)}% OFF</div>
                    )}
                  </div>

                  <div className="pp-body">
                    <h3 className="pp-name">{p.Name}</h3>
                    <p className="pp-short">{p.ShortDescription}</p>

                    <div className="pp-footer">
                      <div className="pp-prices">
                        <div className="pp-curraent">
                          {fmt(p.DiscountPrice ?? p.Price)}
                        </div>
                        {p.DiscountPrice && (
                          <div className="pp-old">{fmt(p.Price)}</div>
                        )}
                      </div>

                      <div className="pp-actions">
                        <button
                          className="btn-primary"
                          onClick={() => setQuickView(p)}
                        >
                          Quick view
                        </button>
                      </div>
                    </div>

                    <div className="pp-meta">
                      <span className="muted">{p.Brand}</span>
                      <span className="muted">{p.Category}</span>
                      <span className="muted">Stock: {p.Stock}</span>
                    </div>
                  </div>
                </article>
              ))}
            </>
          )}
        </section>
      </main>
      {/* pagination controls */}
      {!loading && pageItems.length > 0 && (
        <div className="pp-pagination">
          <div className="pp-pageinfo">
            Page {page} of {totalPages}
          </div>
          <div className="pp-controls">
            <button
              onClick={() => setPage((s) => Math.max(1, s - 1))}
              className="small"
            >
              Prev
            </button>
            <span className="pp-page-number">{page}</span>
            <button
              onClick={() => setPage((s) => Math.min(totalPages, s + 1))}
              className="small"
            >
              Next
            </button>
          </div>
        </div>
      )}
      {/* quick view modal */}
      {quickView && (
        <div className="pp-modal" onClick={() => setQuickView(null)}>
          <div className="pp-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-row">
              <img
                className="modal-img"
                src={`${baseImageUrl}${quickView.ImageUrl}`}
                alt={quickView.Name}
              />
              <div className="modal-info">
                <h3>{quickView.Name}</h3>
                <div className="modal-prices">
                  <div className="pp-current">
                    {fmt(quickView.DiscountPrice ?? quickView.Price)}
                  </div>
                  {quickView.DiscountPrice && (
                    <div className="pp-old">{fmt(quickView.Price)}</div>
                  )}
                </div>
                <p className="muted">
                  Brand: {quickView.Brand} • Category: {quickView.Category}
                </p>
                <p className="modal-desc">{quickView.LongDescription}</p>
                <div className="modal-actions">
                  <button
                    className="btn-primary"
                    onClick={() => setQuickView(null)}
                  >
                    Close
                  </button>
                  <button
                    className="btn-ghost"
                    onClick={() => handleAddToCart(quickView._id)}
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
