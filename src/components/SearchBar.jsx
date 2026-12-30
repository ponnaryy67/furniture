import { useState } from "react";
import { useNavigate } from "react-router-dom";

// ប្រមូល products ពីគ្រប់ file ក្នុង src/pages ដែលមាន "export const products"
const pages = import.meta.glob("../pages/*.jsx", { eager: true });
const products = Object.values(pages).flatMap((page) => page.products || []);

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const navigate = useNavigate();

  const text = query.trim().toLowerCase();
  const results = text
    ? products.filter((p) => p.name.toLowerCase().includes(text)).slice(0, 6)
    : [];

  function goTo(product) {
    setQuery("");
    setOpen(false);
    navigate("/product", { state: { product } });
  }

  function onKeyDown(e) {
    if (e.key === "Escape") setOpen(false);
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((active + 1) % results.length);
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((active - 1 + results.length) % results.length);
    }
    if (e.key === "Enter") goTo(results[active] || results[0]);
  }

  return (
    <div className="sbar">
      <style>{css}</style>
      <svg className="sbar-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        className="sbar-input"
        type="search"
        aria-label="Search products"
        placeholder="Search products..."
        value={query}
        onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(0); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
      />
      {open && text && (
        <ul className="sbar-list">
          {results.length === 0 && <li className="sbar-none">No products found</li>}
          {results.map((p, i) => (
            <li key={`${p.name}-${i}`}>
              <button
                type="button"
                className={i === active ? "sbar-item on" : "sbar-item"}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActive(i)}
                onClick={() => goTo(p)}
              >
                <img src={p.image} alt="" />
                <span>{p.name}</span>
                <b>${p.price.toFixed(2)}</b>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const css = `
.sbar { position:relative; width:270px; }
.sbar-icon { position:absolute; left:16px; top:12px; color:#2f2a25; pointer-events:none; }
.sbar-input { box-sizing:border-box; width:100%; height:42px; padding:0 16px 0 42px; border:1px solid #d9d2c6; border-radius:999px; background:#fff; font:inherit; font-size:14px; color:#2f2a25; outline:none; }
.sbar-input:focus { border-color:#2f2a25; }
.sbar-list { position:absolute; top:50px; right:0; width:320px; z-index:100; margin:0; padding:8px; list-style:none; background:#fff; border-radius:18px; box-shadow:0 10px 30px rgba(60,45,30,.18); }
.sbar-item { display:flex; align-items:center; gap:12px; width:100%; padding:8px; border:none; border-radius:12px; background:none; font:inherit; font-size:14px; text-align:left; cursor:pointer; color:#2f2a25; }
.sbar-item.on { background:#f5f1e6; }
.sbar-item img { width:48px; height:48px; object-fit:contain; }
.sbar-item span { flex:1; }
.sbar-none { padding:12px; font-size:14px; color:#777; }
@media (max-width:640px) { .sbar { display:none; } }
`;


