import React from "react";

export default function ProductCard({ product }) {
  return (
    <article className="product-card" role="listitem" aria-labelledby={`p-title-${product.id}`}>
      <div className="image-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
      </div>
      <div className="card-body">
        <h4 id={`p-title-${product.id}`} className="product-title">{product.title}</h4>
        <p className="product-category">{product.category}</p>
        <div className="price-row">
          <div className="price">${product.price.toFixed(2)}</div>
          <button className="btn">Add to cart</button>
        </div>
      </div>
    </article>
  );
}
