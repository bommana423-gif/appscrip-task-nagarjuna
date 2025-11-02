import React from "react";

export default function Header({ search, setSearch }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand" aria-label="Homepage">
          <a href="/" className="logo">
            <svg width="36" height="36" viewBox="0 0 24 24" aria-hidden="true">
              <rect width="24" height="24" rx="4" fill="#5b21b6"></rect>
            </svg>
            <span className="brand-text">GreenShop</span>
          </a>
        </div>

        <div className="search" role="search">
          <label htmlFor="search-input" className="visually-hidden">Search products</label>
          <input
            id="search-input"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products, e.g., jacket, sneakers..."
            aria-label="Search products"
          />
        </div>

        <nav className="nav" aria-label="Main navigation">
          <a href="#offers">Offers</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
