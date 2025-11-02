import React, { useState, useEffect } from "react";

export default function Filters({
  categories,
  selectedCategory,
  onCategoryChange,
  priceBounds,
  priceRange,
  onPriceChange,
}) {
  const [localMin, setLocalMin] = useState(priceRange[0]);
  const [localMax, setLocalMax] = useState(priceRange[1]);

  useEffect(() => {
    setLocalMin(priceRange[0]);
    setLocalMax(priceRange[1]);
  }, [priceRange]);

  useEffect(() => {
    // ensure local bounds follow global bounds
    setLocalMin((v) => Math.max(v, priceBounds[0]));
    setLocalMax((v) => Math.min(v, priceBounds[1]));
  }, [priceBounds]);

  const applyPrice = () => {
    let min = Number(localMin);
    let max = Number(localMax);
    if (isNaN(min) || isNaN(max)) return;
    if (min > max) [min, max] = [max, min];
    onPriceChange([Math.max(min, priceBounds[0]), Math.min(max, priceBounds[1])]);
  };

  const resetFilters = () => {
    onCategoryChange("all");
    onPriceChange([priceBounds[0], priceBounds[1]]);
  };

  return (
    <div>
      <h2>Filters</h2>

      <section aria-labelledby="category-heading">
        <h3 id="category-heading">Category</h3>
        <ul className="category-list">
          {categories.map((c) => (
            <li key={c}>
              <label>
                <input
                  type="radio"
                  name="category"
                  value={c}
                  checked={selectedCategory === c}
                  onChange={() => onCategoryChange(c)}
                />
                <span className="cat-name">{c}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="price-heading" className="price-filter">
        <h3 id="price-heading">Price</h3>
        <div className="price-controls">
          <input
            type="number"
            aria-label="Minimum price"
            value={localMin}
            min={priceBounds[0]}
            max={priceBounds[1]}
            onChange={(e) => setLocalMin(e.target.value)}
          />
          <span>—</span>
          <input
            type="number"
            aria-label="Maximum price"
            value={localMax}
            min={priceBounds[0]}
            max={priceBounds[1]}
            onChange={(e) => setLocalMax(e.target.value)}
          />
        </div>
        <div className="price-actions">
          <button onClick={applyPrice}>Apply</button>
          <button className="link-btn" onClick={resetFilters}>Reset</button>
        </div>
      </section>
    </div>
  );
}
