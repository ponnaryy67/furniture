import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const API = (import.meta.env.VITE_API_URL || "http://localhost:4000") + "/api";

function load(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

// Send the wishlist to Laravel
function syncWishlist(list) {
  const items = list.map((p) => {
    const image = p.image ? new URL(p.image, window.location.origin).href : null;
    return {
      name: p.name,
      price: Number(String(p.price).replace(/[^0-9.]/g, "")),
      image: image && image.length <= 255 ? image : null,
    };
  });

  fetch(`${API}/wishlist/sync`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    body: JSON.stringify({ items }),
  })
    .then((res) => {
      if (!res.ok) console.error("Wishlist not saved:", res.status);
    })
    .catch((err) => console.error("Wishlist not saved:", err));
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => load("cart"));
  const [wishlist, setWishlist] = useState(() => load("wishlist"));

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (product, qty = 1) =>
    setCart((list) =>
      list.some((x) => x.name === product.name)
        ? list.map((x) => (x.name === product.name ? { ...x, qty: x.qty + qty } : x))
        : [...list, { name: product.name, price: product.price, image: product.image, qty }],
    );

  const removeFromCart = (name) => setCart((list) => list.filter((x) => x.name !== name));

  const changeQty = (name, qty) =>
    setCart((list) => list.map((x) => (x.name === name ? { ...x, qty: Math.max(1, qty) } : x)));

  const isWished = (p) => wishlist.some((x) => x.name === p.name);

  const toggleWish = (p) => {
    const next = isWished(p)
      ? wishlist.filter((x) => x.name !== p.name)
      : [...wishlist, p];
    setWishlist(next);
    syncWishlist(next);
  };

  const count = cart.reduce((sum, x) => sum + x.qty, 0);

  return (
    <CartContext.Provider
      value={{ cart, count, addToCart, removeFromCart, changeQty, wishlist, isWished, toggleWish }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);

export function CartBadge() {
  const { count } = useCart();
  if (count === 0) return null;

  return (
    <span
      style={{
        position: "absolute", top: -8, right: -10, minWidth: 18, height: 18, padding: "0 5px",
        boxSizing: "border-box", borderRadius: 999, background: "#d64550", color: "#fff",
        fontSize: 11, fontWeight: 700, lineHeight: "18px", textAlign: "center",
      }}
    >
      {count}
    </span>
  );
}


