import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import kitchenbanner1 from "../images/kitchen-banner1.jpg";
import kitchenbanner2 from "../images/kitchen-banner2.jpg";
import kitchenbanner3 from "../images/kitchen-banner3.jpg";

import kitchencabinet1 from "../images/kitchen-cabinet1.jpg";
import kitchencabinet2 from "../images/kitchen-cabinet2.jpg";
import kitchencabinet3 from "../images/kitchen-cabinet3.jpg";
import kitchencabinet4 from "../images/kitchen-cabinet4.jpg";

import kitchenisland1 from "../images/kitchen-island1.jpg";
import kitchenisland2 from "../images/kitchen-island2.jpg";
import kitchenisland3 from "../images/kitchen-island3.jpg";
import kitchenisland4 from "../images/kitchen-island4.jpg";

import pantry1 from "../images/pantry1.jpg";
import pantry2 from "../images/pantry2.jpg";
import pantry3 from "../images/pantry3.jpg";
import pantry4 from "../images/pantry4.jpg";

import shelves1 from "../images/shelves1.jpg";
import shelves2 from "../images/shelves2.jpg";
import shelves3 from "../images/shelves3.jpg";
import shelves4 from "../images/shelves4.jpg";

import couter1 from "../images/couter1.jpg";
import couter2 from "../images/couter2.jpg";
import couter3 from "../images/couter3.jpg";
import couter4 from "../images/couter4.jpg";

import storage1 from "../images/storage1.jpg";
import storage2 from "../images/storage2.jpg";
import storage3 from "../images/storage3.jpg";
import storage4 from "../images/storage4.jpg";

const banners = [
  {
    id: 1,
    title: "Make Your Home Beautiful",
    subtitle: "Discover furniture that brings comfort and style to your home.",
    primaryBtn: "Shop Collection",
    secondaryBtn: "Explore More",
    image: kitchenbanner1,
    link: "/collection",
  },
  {
    id: 2,
    title: "Elevate Your Kitchen Space",
    subtitle: "Crafted with premium materials designed for modern kitchen.",
    primaryBtn: "View New Arrivals",
    secondaryBtn: "Browse Styles",
    image: kitchenbanner2,
    link: "/living",
  },
  {
    id: 3,
    title: "Timeless Comfort & Design",
    subtitle:
      "Turn every room into an inspiring haven of warmth and relaxation.",
    primaryBtn: "Explore Offers",
    secondaryBtn: "Our Story",
    image: kitchenbanner3,
    link: "/bedroom",
  },
];

const item = (id, name, category, price, rating, image) => ({
  id,
  name,
  category,
  price,
  rating,
  image,
  images: [image],
});

const rows = [
  {
    title: "Kitchen Cabinet",
    tag: "New",
    items: [
      item(1, "Oak Wall & Base Cabinet", "Kitchen Cabinet", 449, 4.8, kitchencabinet1),
      item(2, "Charcoal Sink Cabinet Set", "Kitchen Cabinet", 529, 4.8, kitchencabinet2),
      item(3, "White Shaker Sink Cabinet", "Kitchen Cabinet", 489, 4.8, kitchencabinet3),
      item(4, "Oven & Sink Cabinet Suite", "Kitchen Cabinet", 599, 4.8, kitchencabinet4),
    ],
  },
  {
    title: "Kitchen Island",
    tag: "Hot",
    items: [
      item(5, "Extended Kitchen Island", "Kitchen Island", 699, 4.9, kitchenisland1),
      item(6, "Seating Kitchen Island", "Kitchen Island", 599, 4.7, kitchenisland2),
      item(7, "Compact Prep Island", "Kitchen Island", 549, 4.8, kitchenisland3),
      item(8, "Oak Breakfast Island Set", "Kitchen Island", 799, 4.9, kitchenisland4),
    ],
  },
  {
    title: "Pantry Cabinet",
    tag: "Top",
    items: [
      item(9, "Black Frame Glass Pantry", "Pantry Cabinet", 649, 4.9, pantry1),
      item(10, "Tall Cream Display Pantry", "Pantry Cabinet", 549, 4.8, pantry2),
      item(11, "Oak Glass-Door Pantry", "Pantry Cabinet", 499, 4.7, pantry3),
      item(12, "Drawer Hutch Pantry", "Pantry Cabinet", 579, 4.8, pantry4),
    ],
  },
  {
    title: "Kitchen Shelves",
    tag: "New",
    items: [
      item(13, "Floating Wall Shelf Set", "Kitchen Shelves", 189, 4.9, shelves1),
      item(14, "Corner Open Shelf Layout", "Kitchen Shelves", 249, 4.6, shelves2),
      item(15, "Wood Overhead Rack Set", "Kitchen Shelves", 299, 4.7, shelves3),
      item(16, "Rail & Jar Wall Shelf", "Kitchen Shelves", 219, 4.8, shelves4),
    ],
  },
  {
    title: "Bar Counter",
    tag: "Sale",
    items: [
      item(17, "Oak Shelf Bar Counter", "Bar Counter", 279, 4.8, couter1),
      item(18, "Counter Table & Stool", "Bar Counter", 329, 4.7, couter2),
      item(19, "Walnut Counter & 2 Stools", "Bar Counter", 449, 4.6, couter3),
      item(20, "Oval Counter & 4 Stools", "Bar Counter", 499, 4.8, couter4),
    ],
  },
  {
    title: "Storage Rack",
    tag: "Top",
    items: [
      item(21, "4-Tier Utility Rack", "Storage Rack", 129, 4.8, storage1),
      item(22, "Matte Black 5-Tier Rack", "Storage Rack", 149, 4.7, storage2),
      item(23, "Metal & Wood Shelving Rack", "Storage Rack", 159, 4.6, storage3),
      item(24, "Asymmetric Storage Rack", "Storage Rack", 179, 4.7, storage4),
    ],
  },
];

export const products = rows.flatMap((row) => row.items);

const css = `
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap");

.hero-slider { position:relative; width:100%; height:clamp(380px,45vw,560px); overflow:hidden; background:#fbf8f3; font-family:"Poppins",sans-serif; }
.slider-container { display:flex; width:300%; height:100%; will-change:transform; transition:transform .85s cubic-bezier(.22,1,.36,1); }
.slide { position:relative; width:33.333333%; height:100%; flex:0 0 33.333333%; display:flex; align-items:center; padding:0 clamp(20px,7vw,120px); box-sizing:border-box; overflow:hidden; }
.slide-img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:center 62%; filter:contrast(1.06) saturate(1.08) brightness(.99); z-index:0; }
.slide::after { content:""; position:absolute; inset:0; background:linear-gradient(90deg,rgba(251,248,243,.94) 0%,rgba(251,248,243,.72) 28%,rgba(251,248,243,.14) 50%,transparent 68%); z-index:1; pointer-events:none; }
.slide-content { position:relative; z-index:2; max-width:620px; }
.slide-title { margin:0 0 16px; font-size:clamp(32px,3.4vw,54px); font-weight:700; line-height:1.15; color:#26332c; }
.slide-subtitle { margin:0 0 32px; font-size:clamp(14px,1.2vw,17px); line-height:1.6; color:#554e46; }
.slide-actions { display:flex; align-items:center; gap:16px; }
.btn-primary, .btn-secondary { display:inline-flex; align-items:center; gap:8px; padding:14px 28px; border-radius:99px; text-decoration:none; font-size:14px; font-weight:600; transition:.25s; }
.btn-primary { background:#3f6150; color:white; }
.btn-primary:hover { background:#2f4b3d; transform:translateY(-2px); }
.btn-secondary { background:white; color:#2f2a25; border:1px solid #dcd3c3; }
.btn-secondary:hover { border-color:#3f6150; background:#fdfbf7; }
.slider-dots { position:absolute; bottom:24px; left:clamp(20px,7vw,120px); z-index:10; display:flex; gap:8px; }
.slider-dot { width:10px; height:10px; border-radius:50%; background:#c7bea2; border:none; cursor:pointer; padding:0; transition:.25s; }
.slider-dot.active { width:24px; border-radius:10px; background:#3f6150; }

/* PRODUCTS */
.rows { background:#fbf8f3; padding-bottom:88px; }
.arrivals { padding:130px 0 0; font-family:"Poppins",sans-serif; color:#2f2a25; }
.arrivals-inner { max-width:1800px; margin:auto; padding:0 clamp(20px,3.5vw,64px); }
.arrivals-head { display:flex; align-items:center; justify-content:space-between; margin-bottom:24px; }
.arrivals-title { margin:0; font-size:clamp(20px,1.6vw,26px); font-weight:600; }
.products-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:clamp(16px,1.8vw,32px); }
.product-card { position:relative; display:flex; flex-direction:column; padding:10px; background:#fdfaf4; border:1px solid #f1e9da; border-radius:24px; box-shadow:0 2px 12px rgba(60,45,30,.04); transition:transform .3s, box-shadow .3s; }
.product-card:hover { transform:translateY(-3px); box-shadow:0 8px 18px rgba(60,45,30,.09); }
.product-media { position:relative; overflow:hidden; border-radius:18px; aspect-ratio:4/3; background:#f7f2e8; }
.product-media img { display:block; width:100%; height:100%; padding:18px; box-sizing:border-box; object-fit:contain; mix-blend-mode:multiply; }
.product-tag { position:absolute; top:12px; left:12px; padding:5px 12px; border-radius:999px; background:#3f6150; color:white; font-size:11px; font-weight:600; }
.wish-btn { position:absolute; top:10px; right:10px; display:grid; place-items:center; width:36px; height:36px; border:none; border-radius:50%; background:rgba(255,255,255,.8); color:#2f2a25; cursor:pointer; }
.wish-btn.on { color:#d64550; }
.wish-btn.on svg { fill:currentColor; }
.product-info { display:flex; flex-direction:column; padding:14px 10px 8px; }
.product-cat { margin:0 0 4px; font-size:11px; font-weight:500; letter-spacing:1.2px; text-transform:uppercase; color:#8a8f7f; }
.product-name { margin:0 0 8px; font-size:clamp(16px,1.2vw,19px); font-weight:600; color:#26332c; }
.rating { display:flex; align-items:center; gap:8px; font-size:12.5px; color:#7c8580; }
.stars { font-size:14px; letter-spacing:2px; background:linear-gradient(90deg,#e9a100 var(--pct),#d8cdb8 var(--pct)); -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; }
.product-price { margin-top:12px; font-size:clamp(20px,1.6vw,24px); font-weight:700; color:#26332c; }
.product-price small { font-size:.55em; font-weight:500; color:#8a8f7f; }
.product-bottom { display:flex; align-items:center; gap:12px; margin-top:10px; padding-top:14px; border-top:1px dashed #e8dfcc; }
.view-btn, .cart-btn { flex:1; display:inline-flex; align-items:center; justify-content:center; gap:8px; padding:10px 16px; border:1px solid transparent; border-radius:999px; font:inherit; font-size:13px; font-weight:600; cursor:pointer; transition:.2s; }
.view-btn { background:#f5f1e6; border-color:#ddd3bf; color:#26332c; }
.view-btn:hover { background:#ece5d3; }
.cart-btn { background:#3f6150; color:white; }
.cart-btn:hover, .cart-btn.added { background:#2f4b3d; }

@media (max-width:1200px) { .products-grid { grid-template-columns:repeat(2,1fr); } }
@media (max-width:768px) {
  .hero-slider { height:420px; }
  .slider-dots { left:20px; bottom:16px; }
}
@media (max-width:560px) {
  .hero-slider { height:350px; }
  .slide { padding:0 20px; }
  .slide-title { font-size:28px; }
  .slide-subtitle { margin-bottom:20px; }
  .slide-actions { gap:10px; }
  .btn-primary, .btn-secondary { padding:10px 14px; font-size:12px; }
  .products-grid { grid-template-columns:1fr; }
}
@media (prefers-reduced-motion:reduce) { .slider-container { transition:none; } }
`;

const Svg = ({ children, size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const HeartIcon = () => (
  <Svg size={19}>
    <path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11Z" />
  </Svg>
);

const CartIcon = () => (
  <Svg size={17}>
    <path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L21.5 8H6" />
    <circle cx="10" cy="20.5" r="1.2" />
    <circle cx="18" cy="20.5" r="1.2" />
  </Svg>
);

const CheckIcon = () => (
  <Svg size={17}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </Svg>
);

function ProductRow({ title, tag, items, index }) {
  const [added, setAdded] = useState(null);
  const titleId = `row-title-${index}`;
  const { addToCart, isWished, toggleWish } = useCart();

  const handleAdd = (p) => {
    addToCart(p);
    setAdded(p.id);
    setTimeout(() => setAdded((cur) => (cur === p.id ? null : cur)), 1500);
  };

  return (
    <section className="arrivals" aria-labelledby={titleId}>
      <div className="arrivals-inner">
        <div className="arrivals-head">
          <h2 className="arrivals-title" id={titleId}>
            {title}
          </h2>
        </div>

        <div className="products-grid">
          {items.map((p) => (
            <article key={p.id} className="product-card">
              <div className="product-media">
                <img src={p.image} alt={p.name} />
                {tag && <span className="product-tag">{tag}</span>}
                <button
                  type="button"
                  className={`wish-btn ${isWished(p) ? "on" : ""}`}
                  aria-label={`Add ${p.name} to wishlist`}
                  aria-pressed={isWished(p)}
                  onClick={() => toggleWish(p)}
                >
                  <HeartIcon />
                </button>
              </div>

              <div className="product-info">
                <p className="product-cat">{p.category}</p>
                <h3 className="product-name">{p.name}</h3>

                <div className="rating">
                  <span
                    className="stars"
                    style={{ "--pct": `${(p.rating / 5) * 100}%` }}
                    aria-hidden="true"
                  >
                    ★★★★★
                  </span>
                  <span>{p.rating}</span>
                </div>

                <span className="product-price">
                  ${p.price}
                  <small>.00</small>
                </span>

                <div className="product-bottom">
                  <Link
                    to="/product"
                    state={{ product: p }}
                    className="view-btn"
                  >
                    View
                  </Link>
                  <button
                    type="button"
                    className={`cart-btn ${added === p.id ? "added" : ""}`}
                    onClick={() => handleAdd(p)}
                  >
                    {added === p.id ? <CheckIcon /> : <CartIcon />}
                    {added === p.id ? "Added" : "Add to Cart"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Kitchen() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <style>{css}</style>

      <section className="hero-slider" aria-label="Featured Furniture Banner">
        <div
          className="slider-container"
          style={{
            transform: `translate3d(-${currentSlide * (100 / banners.length)}%, 0, 0)`,
          }}
        >
          {banners.map((slide, idx) => (
            <div key={slide.id} className="slide">
              <img
                src={slide.image}
                alt={slide.title}
                className="slide-img"
                loading={idx === 0 ? "eager" : "lazy"}
                decoding="async"
              />
              <div className="slide-content">
                <h1 className="slide-title">{slide.title}</h1>
                <p className="slide-subtitle">{slide.subtitle}</p>
                <div className="slide-actions">
                  <Link to={slide.link} className="btn-primary">
                    {slide.primaryBtn} &rarr;
                  </Link>
                  <Link to={slide.link} className="btn-secondary">
                    {slide.secondaryBtn}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="slider-dots">
          {banners.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentSlide(index)}
              className={`slider-dot ${index === currentSlide ? "active" : ""}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      <div className="rows">
        {rows.map((row, i) => (
          <ProductRow
            key={row.title}
            index={i}
            title={row.title}
            tag={row.tag}
            items={row.items}
          />
        ))}
      </div>
    </>
  );
}

