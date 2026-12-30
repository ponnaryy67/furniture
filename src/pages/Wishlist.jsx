import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Wishlist() {
  const { wishlist, toggleWish, addToCart } = useCart();

  return (
    <main className="wish-page">
      <style>{css}</style>
      {wishlist.length === 0 ? (
        <EmptyFavorites />
      ) : (
        <>
          <h1>Your favorites</h1>
          <div className="wish-grid">
            {wishlist.map((p) => (
              <article key={p.name} className="wish-card">
                <button type="button" className="wish-x" aria-label={`Remove ${p.name}`} onClick={() => toggleWish(p)}>×</button>
                <div className="wish-img"><img src={p.image} alt={p.name} /></div>
                <h3>{p.name}</h3>
                <div className="wish-price">${p.price.toFixed(2)}</div>
                <div className="wish-actions">
                  <Link to="/product" state={{ product: p }} className="w-btn">View</Link>
                  <button type="button" className="w-btn dark" onClick={() => addToCart(p)}>Add to Cart</button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </main>
  );
}

function EmptyFavorites() {
  return (
    <section className="empty">
      <svg className="empty-art" viewBox="0 0 280 230" aria-hidden="true">
        <circle cx="140" cy="122" r="104" fill="#f0e5d8" />
        <ellipse cx="140" cy="205" rx="92" ry="9" fill="#dccdb8" />

        {/* chair legs */}
        <path d="M86 180l-8 24M194 180l8 24" stroke="#8a6248" strokeWidth="8" strokeLinecap="round" />

        {/* chair body */}
        <rect x="80" y="72" width="120" height="100" rx="44" fill="#5d8a72" />
        <rect x="52" y="122" width="44" height="64" rx="22" fill="#3f6150" />
        <rect x="184" y="122" width="44" height="64" rx="22" fill="#3f6150" />
        <rect x="84" y="148" width="112" height="38" rx="16" fill="#6f9c83" />

        {/* sleepy face */}
        <path d="M110 112q8 8 16 0M154 112q8 8 16 0M132 128q8 7 16 0" fill="none" stroke="#26332c" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="106" cy="127" r="7" fill="#f2a7a0" />
        <circle cx="174" cy="127" r="7" fill="#f2a7a0" />

        {/* floating hearts */}
        <path className="heart" d="M224 72c-22-13-24-34-10-37 6-1 9 3 10 6 1-3 4-7 10-6 14 3 12 24-10 37z" fill="#e57373" />
        <path className="heart late" d="M56 88c-13-8-14-20-6-22 4-1 5 2 6 4 1-2 2-5 6-4 8 2 7 14-6 22z" fill="#f2a7a0" />
      </svg>

      <h1>No favorites yet</h1>
      <p>This little chair is dreaming of company. Tap the heart on a piece you love to save it here.</p>
      <Link to="/home" className="empty-btn">Browse products</Link>
    </section>
  );
}

const css = `
.wish-page { max-width:1400px; margin:0 auto; padding:48px 24px; min-height:60vh; font-family:"Poppins",sans-serif; color:#26332c; }
.empty { max-width:440px; margin:0 auto; text-align:center; }
.empty-art { width:100%; max-width:300px; height:auto; }
.empty h1 { margin:20px 0 8px; font-size:30px; }
.empty p { margin:0 0 24px; line-height:1.7; color:#5f6b64; }
.empty-btn { display:inline-block; padding:13px 32px; border-radius:999px; background:#3f6150; color:#fff; font-weight:600; text-decoration:none; transition:transform .2s; }
.empty-btn:hover { transform:translateY(-3px); }
.empty-btn:focus-visible { outline:3px solid #e57373; outline-offset:3px; }
.heart { animation:float 2.8s ease-in-out infinite; }
.heart.late { animation-delay:-1.4s; }
@keyframes float { 50% { transform:translateY(-9px); } }
@media (prefers-reduced-motion:reduce) { .heart { animation:none; } .empty-btn { transition:none; } }
.wish-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(280px,1fr)); gap:28px; }
.wish-card { position:relative; padding:12px; background:#fdfaf4; border:1px solid #f1e9da; border-radius:24px; box-shadow:0 4px 16px rgba(60,45,30,.06); }
.wish-x { position:absolute; top:20px; right:20px; z-index:1; width:36px; height:36px; border:none; border-radius:50%; background:#fff; font-size:22px; box-shadow:0 2px 8px rgba(0,0,0,.14); cursor:pointer; }
.wish-x:hover { background:#d64550; color:#fff; }
.wish-img { aspect-ratio:4/3; padding:16px; background:#f7f2e8; border-radius:18px; }
.wish-img img { width:100%; height:100%; object-fit:contain; mix-blend-mode:multiply; }
.wish-card h3 { margin:16px 8px 4px; font-size:18px; }
.wish-price { margin:0 8px; font-size:22px; font-weight:700; }
.wish-actions { display:flex; gap:10px; margin-top:16px; padding-top:14px; border-top:1px dashed #e8dfcc; }
.w-btn { flex:1; padding:11px 20px; border:1px solid #ddd3bf; border-radius:999px; background:#f5f1e6; color:#26332c; font:inherit; font-size:14px; font-weight:600; text-align:center; text-decoration:none; cursor:pointer; }
.w-btn.dark { background:#3f6150; border-color:#3f6150; color:#fff; }
`;


