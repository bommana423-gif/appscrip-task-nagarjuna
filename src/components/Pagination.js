import React from "react";

export default function Pagination({ current, total, onChange }) {
  if (total <= 1) return null;
  const pages = [];
  const start = Math.max(1, current - 2);
  const end = Math.min(total, current + 2);
  for (let p = start; p <= end; p++) pages.push(p);

  return (
    <nav className="pagination" role="navigation" aria-label="Pagination">
      <button onClick={() => onChange(1)} disabled={current === 1} aria-label="First page">«</button>
      <button onClick={() => onChange(current - 1)} disabled={current === 1} aria-label="Previous page">‹</button>

      {start > 1 && <span className="dots">…</span>}
      {pages.map((p) => (
        <button
          key={p}
          className={p === current ? "active" : ""}
          onClick={() => onChange(p)}
          aria-current={p === current ? "page" : undefined}
        >
          {p}
        </button>
      ))}
      {end < total && <span className="dots">…</span>}

      <button onClick={() => onChange(current + 1)} disabled={current === total} aria-label="Next page">›</button>
      <button onClick={() => onChange(total)} disabled={current === total} aria-label="Last page">»</button>
    </nav>
  );
}
