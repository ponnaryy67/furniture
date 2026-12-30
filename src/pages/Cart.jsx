import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import qr from "../images/qr.jpg";

const API = (import.meta.env.VITE_API_URL || "http://localhost:4000") + "/api";

const fields = [
  { key: "name", label: "Full name", type: "text", auto: "name" },
  { key: "email", label: "Email", type: "email", auto: "email" },
  { key: "phone", label: "Phone number", type: "tel", auto: "tel" },
  { key: "address", label: "Delivery address", type: "text", auto: "street-address" },
];

export default function Cart() {
  const { cart, changeQty, removeFromCart } = useCart();
  const [step, setStep] = useState("cart"); // cart, details, review, done
  const [info, setInfo] = useState({ name: "", email: "", phone: "", address: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const total = cart.reduce((sum, x) => sum + x.price * x.qty, 0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const toReview = (e) => {
    e.preventDefault();
    setStep("review");
  };

  const placeOrder = async () => {
    setSaving(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("Please log in again before placing an order.");
      }

      const items = cart.map((x) => ({
        product_id: x.id ?? x.product_id,
        name: x.name,
        price: x.price,
        qty: x.qty,
      }));

      const res = await fetch(`${API}/order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: info.name,
          email: info.email,
          phone: info.phone,
          address: info.address,
          total,
          items,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || `Order failed (${res.status})`);
      }

      cart.forEach((x) => removeFromCart(x.name));
      setStep("done");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  let view;

  if (step === "done") {
    view = (
      <div className="box center">
        <h2>Thank you, {info.name}!</h2>
        <p>Your order details are complete 🫶🫶.</p>
        <Link to="/home" className="main-btn">Back to Home</Link>
      </div>
    );
  } else if (cart.length === 0) {
    view = (
      <div className="box center">
        <h2>Your cart is empty</h2>
        <p>Find a sofa, chair or lamp that feels like home.</p>
        <Link to="/home" className="main-btn">Start shopping</Link>
      </div>
    );
  } else if (step === "details") {
    view = (
      <form className="box" onSubmit={toReview}>
        <h2>Your details</h2>
        {fields.map((f) => (
          <label key={f.key}>
            {f.label}
            <input
              required
              type={f.type}
              autoComplete={f.auto}
              pattern={f.key === "phone" ? "[0-9+ ]{8,15}" : ".*\\S.*"}
              value={info[f.key]}
              onChange={(e) => setInfo({ ...info, [f.key]: e.target.value })}
            />
          </label>
        ))}
        <div className="actions-row">
          <button type="button" className="back-btn" onClick={() => setStep("cart")}>Back</button>
          <button type="submit" className="main-btn">Continue</button>
        </div>
      </form>
    );
  } else if (step === "review") {
    view = (
      <div className="box">
        <h2>Check your order</h2>
        {fields.map((f) => (
          <p key={f.key}><strong>{f.label}:</strong> {info[f.key]}</p>
        ))}
        <div className="qr-box">
          <h3>Scan to pay</h3>
          <img src={qr} alt="KHQR payment code" />
          <p>Amount: <strong>${total.toFixed(2)}</strong></p>
        </div>
        {error && <p role="alert" style={{ color: "#d64550" }}>{error}</p>}
        <div className="actions-row">
          <button type="button" className="back-btn" onClick={() => setStep("details")}>Back</button>
          <button type="button" className="main-btn" onClick={placeOrder} disabled={saving}>
            {saving ? "Saving..." : "Place order"}
          </button>
        </div>
      </div>
    );
  } else {
    view = (
      <>
        {cart.map((x) => (
          <div className="cart-row" key={x.name}>
            <img src={x.image} alt={x.name} />
            <div className="cart-name">
              <strong>{x.name}</strong>
              <span>${x.price.toFixed(2)}</span>
            </div>
            <button type="button" aria-label="Decrease quantity" onClick={() => changeQty(x.name, x.qty - 1)}>−</button>
            <span>{x.qty}</span>
            <button type="button" aria-label="Increase quantity" onClick={() => changeQty(x.name, x.qty + 1)}>+</button>
            <strong className="cart-sum">${(x.price * x.qty).toFixed(2)}</strong>
            <button type="button" className="cart-remove" onClick={() => removeFromCart(x.name)}>Remove</button>
          </div>
        ))}
        <h2 className="cart-total">Total: ${total.toFixed(2)}</h2>
        <div className="actions-row">
          <Link to="/home" className="back-btn">Continue shopping</Link>
          <button type="button" className="main-btn" onClick={() => setStep("details")}>Checkout</button>
        </div>
      </>
    );
  }

  const checkout = cart.length > 0 && (step === "details" || step === "review");

  return (
    <main className="cart-page">
      <style>{css}</style>
      {checkout ? (
        <>
          <h1>Checkout</h1>
          <ol className="steps">
            <li className="on">1. Cart</li>
            <li className="on">2. Details</li>
            <li className={step === "review" ? "on" : ""}>3. Review</li>
          </ol>
          <div className="layout">
            {view}
            <aside className="summary">
              <h3>Order summary</h3>
              {cart.map((x) => (
                <div className="item" key={x.name}>
                  <img src={x.image} alt={x.name} />
                  <div>
                    <strong>{x.name}</strong>
                    <span>Qty {x.qty}</span>
                  </div>
                  <b>${(x.price * x.qty).toFixed(2)}</b>
                </div>
              ))}
              <div className="sum-total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </aside>
          </div>
        </>
      ) : (
        <>
          <h1>Your cart</h1>
          {view}
        </>
      )}
    </main>
  );
}

const css = `
.cart-page { max-width:1240px; margin:0 auto; padding:48px 20px; min-height:60vh; font-family:"Poppins",sans-serif; color:#26332c; }
.cart-row { display:flex; flex-wrap:wrap; align-items:center; gap:16px; padding:16px 0; border-bottom:1px solid #e8dfcc; }
.cart-row img { width:90px; height:90px; object-fit:contain; background:#f5f1e6; border-radius:16px; }
.cart-name { flex:1; min-width:140px; display:flex; flex-direction:column; }
.cart-row button { width:34px; height:34px; border-radius:50%; border:1px solid #ddd3bf; background:#f5f1e6; font-size:18px; cursor:pointer; }
.cart-row .cart-remove { width:auto; padding:0 16px; border-radius:999px; font:inherit; font-size:13px; font-weight:600; color:#d64550; }
.cart-sum { min-width:90px; text-align:right; }
.cart-total { text-align:right; }
.box { max-width:560px; margin:0 auto; padding:32px; background:#fbf8f3; border:1px solid #f1e9da; border-radius:28px; }
.center { text-align:center; }
.box label { display:block; margin-bottom:16px; font-weight:600; font-size:14px; }
.box input { display:block; width:100%; box-sizing:border-box; margin-top:6px; padding:12px 16px; border:1px solid #ddd3bf; border-radius:14px; font:inherit; }
.actions-row { display:flex; flex-wrap:wrap; justify-content:flex-end; gap:12px; margin-top:24px; }
.main-btn, .back-btn { display:inline-block; padding:14px 32px; border-radius:999px; border:1px solid #3f6150; font:inherit; font-weight:600; text-decoration:none; cursor:pointer; }
.main-btn { background:#3f6150; color:#fff; }
.back-btn { background:#f5f1e6; color:#26332c; }
.steps { display:flex; justify-content:center; flex-wrap:wrap; gap:12px; padding:0; margin:24px 0; list-style:none; }
.steps li { padding:8px 20px; border-radius:999px; background:#f5f1e6; font-size:14px; font-weight:600; color:#7c8580; }
.steps li.on { background:#3f6150; color:#fff; }
.layout { display:grid; grid-template-columns:1.2fr 1fr; gap:32px; align-items:start; }
.layout .box { max-width:none; width:100%; box-sizing:border-box; margin:0; }
.box h2 { margin-top:0; }
.layout .box { padding:40px; }
.box input:focus { outline:2px solid #3f6150; border-color:transparent; }
.summary { padding:36px; border:1px solid #f1e9da; border-radius:28px; box-shadow:0 8px 24px rgba(60,45,30,.08); }
.summary h3 { margin:0 0 16px; }
.item { display:flex; align-items:center; gap:12px; margin-bottom:14px; font-size:14px; }
.item img { width:64px; height:64px; object-fit:contain; background:#f5f1e6; border-radius:14px; }
.item div { flex:1; display:flex; flex-direction:column; }
.item span { color:#7c8580; }
.sum-total { display:flex; justify-content:space-between; padding-top:16px; border-top:1px dashed #ddd3bf; font-size:20px; font-weight:700; }
.qr-box { margin-top:20px; padding:20px; text-align:center; background:#fff; border:1px dashed #ddd3bf; border-radius:20px; }
.qr-box h3 { margin:0 0 12px; }
.qr-box img { width:220px; max-width:100%; }
@media (max-width:760px) { .layout { grid-template-columns:1fr; } }
`;



