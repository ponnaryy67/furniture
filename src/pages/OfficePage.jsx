import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import officebanner1 from "../images/office-banner1.jpg";
import officebanner2 from "../images/office-banner2.jpg";
import officebanner3 from "../images/office-banner3.jpg";

import office1 from "../images/office1.jpg";
import office2 from "../images/office2.jpg";
import office3 from "../images/office3.jpg";
import office4 from "../images/office4.jpg";

import officechair1 from "../images/office-chair1.jpg";
import officechair2 from "../images/office-chair2.jpg";
import officechair3 from "../images/office-chair3.jpg";
import officechair4 from "../images/office-chair4.jpg";

import bookshelf5 from "../images/bookshelf5.jpg";
import bookshelf6 from "../images/bookshelf6.jpg";
import bookshelf7 from "../images/bookshelf7.jpg";
import bookshelf8 from "../images/bookshelf8.jpg";

import filing1 from "../images/filing1.jpg";
import filing2 from "../images/filing2.jpg";
import filing3 from "../images/filing3.jpg";
import filing4 from "../images/filing4.jpg";

import computerdesk1 from "../images/computer-desk1.jpg";
import computerdesk2 from "../images/computer-desk2.jpg";
import computerdesk3 from "../images/computer-desk3.jpg";
import computerdesk4 from "../images/computer-desk4.jpg";

import tablemeeting1 from "../images/table-meeting1.jpg";
import tablemeeting2 from "../images/table-meeting2.jpg";
import tablemeeting3 from "../images/table-meeting3.jpg";
import tablemeeting4 from "../images/table-meeting4.jpg";

const banners = [
  {
    id: 1,
    title: "Make Your Home Beautiful",
    subtitle: "Discover furniture that brings comfort and style to your home.",
    primaryBtn: "Shop Collection",
    secondaryBtn: "Explore More",
    image: officebanner1,
    link: "/collection",
  },
  {
    id: 2,
    title: "Elevate Your Office Space",
    subtitle: "Crafted with premium materials designed for modern Office.",
    primaryBtn: "View New Arrivals",
    secondaryBtn: "Browse Styles",
    image: officebanner2,
    link: "/office",
  },
  {
    id: 3,
    title: "Timeless Comfort & Design",
    subtitle:
      "Turn every room into an inspiring haven of warmth and relaxation.",
    primaryBtn: "Explore Offers",
    secondaryBtn: "Our Story",
    image: officebanner3,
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
    title: "Office Desk",
    tag: "New",
    items: [
      item(1, "Oak Storage Desk", "Office Desk", 289, 4.8, office1),
      item(2, "Shelf Writing Desk", "Office Desk", 249, 4.8, office2),
      item(3, "Walnut Pedestal Desk", "Office Desk", 319, 4.8, office3),
      item(4, "Executive Wood Desk", "Office Desk", 369, 4.8, office4),
    ],
  },
  {
    title: "Office Chair",
    tag: "Hot",
    items: [
      item(5, "Chrome Mesh Task Chair", "Office Chair", 169, 4.9, officechair1),
      item(6, "High-Back Mesh Chair", "Office Chair", 199, 4.7, officechair2),
      item(7, "Ergonomic Swivel Chair", "Office Chair", 229, 4.8, officechair3),
      item(8, "Fabric Arm Task Chair", "Office Chair", 159, 4.9, officechair4),
    ],
  },
  {
    title: "Bookshelf",
    tag: "Top",
    items: [
      item(9, "Low Cube Bookcase", "Bookshelf", 219, 4.9, bookshelf5),
      item(10, "Asymmetric Tall Shelf", "Bookshelf", 299, 4.8, bookshelf6),
      item(11, "5-Tier Open Bookcase", "Bookshelf", 349, 4.7, bookshelf7),
      item(12, "Compact Wood Bookcase", "Bookshelf", 239, 4.8, bookshelf8),
    ],
  },
  {
    title: "Filing Cabinet",
    tag: "New",
    items: [
      item(13, "Double File Cabinet", "Filing Cabinet", 399, 4.9, filing1),
      item(14, "Tall Storage Cabinet", "Filing Cabinet", 349, 4.6, filing2),
      item(15, "2-Door Office Cabinet", "Filing Cabinet", 279, 4.7, filing3),
      item(16, "4-Drawer Steel Pedestal", "Filing Cabinet", 179, 4.8, filing4),
    ],
  },
  {
    title: "Computer Desk",
    tag: "Sale",
    items: [
      item(17, "Dual-Monitor PC Desk", "Computer Desk", 329, 4.8, computerdesk1),
      item(18, "L-Return Corner Desk", "Computer Desk", 389, 4.7, computerdesk2),
      item(19, "Walnut 3-Drawer Desk", "Computer Desk", 299, 4.6, computerdesk3),
      item(20, "Tower & Printer Desk", "Computer Desk", 279, 4.8, computerdesk4),
    ],
  },
  {
    title: "Meeting Table",
    tag: "Top",
    items: [
      item(21, "Conference Table & Chairs", "Meeting Table", 799, 4.8, tablemeeting1),
      item(22, "Cable-Tray Boardroom Table", "Meeting Table", 649, 4.7, tablemeeting2),
      item(23, "Boat-Shape Meeting Table", "Meeting Table", 499, 4.6, tablemeeting3),
      item(24, "Rectangle Team Table", "Meeting Table", 549, 4.7, tablemeeting4),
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

export default function OfficePage() {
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



