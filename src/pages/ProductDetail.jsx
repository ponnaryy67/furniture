import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ProductGallery from "../components/ProductGallery";

export default function ProductDetail() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const p = state?.product; // sent by the View button
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!p) {
    return (
      <main className="detail">
        <style>{css}</style>
        <p>Product not found. <Link to="/home">Back to Home</Link></p>
      </main>
    );
  }

  return (
    <main className="detail">
      <style>{css}</style>

      <div className="detail-grid">
        {/* Close: go back to the previous page */}
        <button type="button" className="detail-close" aria-label="Close" onClick={() => navigate(-1)}>
          ×
        </button>

        {/* Single large product image */}
        <ProductGallery key={p.name} image={p.image} name={p.name} images={p.images} />

        <div>
          <h1>{p.name}</h1>
          <div className="detail-rating">
            <span aria-hidden="true">★★★★★</span> {p.rating}
          </div>
          <div className="detail-price">${(p.price * qty).toFixed(2)}</div>
          <p><strong>Category:</strong> {p.category}</p>
          <p>
            {p.description ||
              "A comfortable, well-made piece designed to fit beautifully in your home."}
          </p>

          <div className="detail-qty">
            <strong>Quantity</strong>
            <button type="button" aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
            <span>{qty}</span>
            <button type="button" aria-label="Increase quantity" onClick={() => setQty(qty + 1)}>+</button>
          </div>

          <div className="detail-actions">
            <button type="button" className="detail-cart" onClick={() => { addToCart(p, qty); setMessage(`Added ${qty} to cart.`); }}>
              Add to Cart
            </button>
            <button type="button" className="detail-buy" onClick={() => { addToCart(p, qty); setMessage("Ordering is coming soon."); }}>
              Order Now
            </button>
          </div>
          <p role="status">{message}</p>
        </div>
      </div>
    </main>
  );
}

const css = `
.detail { background:#fbf8f3; color:#26332c; font-family:"Poppins",sans-serif; padding:64px 24px; min-height:60vh; }
.detail-close { position:absolute; top:-40px; right:0; width:44px; height:44px; border-radius:50%; border:1px solid #ddd3bf; background:#f5f1e6; color:#26332c; font-size:28px; line-height:1; cursor:pointer; }
.detail-close:hover { background:#3f6150; color:#fff; }
.detail-grid { position:relative; max-width:1280px; margin:0 auto; display:grid; grid-template-columns:1.15fr 1fr; gap:56px; align-items:center; }
.detail h1 { margin:0 0 8px; font-size:clamp(28px,3vw,42px); line-height:1.2; }
.detail-rating span { color:#e9a100; letter-spacing:2px; }
.detail-price { font-size:36px; font-weight:700; margin:20px 0; padding-top:20px; border-top:1px solid #e8dfcc; }
.detail-qty { display:flex; align-items:center; gap:16px; margin:28px 0; }
.detail-qty button { width:36px; height:36px; border-radius:50%; border:1px solid #ddd3bf; background:#f5f1e6; font-size:20px; cursor:pointer; }
.detail-actions { display:flex; flex-wrap:wrap; gap:16px; }
.detail-actions button { padding:14px 36px; border-radius:999px; font:inherit; font-weight:600; cursor:pointer; border:1px solid #3f6150; }
.detail-cart { background:#3f6150; color:#fff; }
.detail-buy { background:#f5f1e6; color:#26332c; }
@media (max-width:800px) { .detail-grid { grid-template-columns:1fr; gap:28px; } }
`;




