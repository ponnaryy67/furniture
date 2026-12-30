import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

import catHome from "../images/furni-home.jpg";
import catLiving from "../images/furni-living.jpg";
import catBed from "../images/furni-bed.jpg";
import catDining from "../images/furni-dining.jpg";
import catOffice from "../images/furni-office.jpg";
import catKitchen from "../images/furni-kitchen.jpg";
import catDecorative from "../images/decor.jpg";

import sofa1 from "../images/sofa1.jpg";
import sofa2 from "../images/sofa2.jpg";
import sofa3 from "../images/sofa3.jpg";
import sofa4 from "../images/sofa4.jpg";
import chair1 from "../images/chair1.jpg";
import chair2 from "../images/chair2.jpg";
import chair3 from "../images/chair3.jpg";
import chair4 from "../images/chair4.jpg";
import chair5 from "../images/chair5.jpg";
import chair6 from "../images/chair6.jpg";
import chair7 from "../images/chair7.jpg";
import chair8 from "../images/chair8.jpg";
import table1 from "../images/table1.jpg";
import table2 from "../images/table2.jpg";
import table3 from "../images/table3.jpg";
import table4 from "../images/table4.jpg";
import lap1 from "../images/lap1.jpg";
import lap2 from "../images/lap2.jpg";
import lap3 from "../images/lap3.jpg";
import lap4 from "../images/lap4.jpg";
import accessories1 from "../images/accessories1.jpg";
import accessories2 from "../images/accessories2.jpg";
import accessories3 from "../images/accessories3.jpg";
import accessories4 from "../images/accessories4.jpg";

const categories = [
  { name: "Home", image: catHome, icon: "home", to: "/" },
  { name: "Living Room", image: catLiving, icon: "sofa", to: "/living" },
  { name: "Bedroom", image: catBed, icon: "bed", to: "/bedroom" },
  { name: "Dining Room", image: catDining, icon: "dining", to: "/dining" },
  { name: "Office", image: catOffice, icon: "office", to: "/office" },
  { name: "Kitchen", image: catKitchen, icon: "kitchen", to: "/kitchen" },
  { name: "Decorative", image: catDecorative, icon: "decorative", to: "/decor" },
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
    title: "New Arrivals",
    tag: "New",
    items: [
      item(1, "Modern Sofa", "New Arrivals", 599, 4.8, sofa1),
      item(2, "2-Seat Sofa", "New Arrivals", 449, 4.8, sofa2),
      item(3, "3-Seat Sofa", "New Arrivals", 649, 4.8, sofa3),
      item(4, "Cream Tufted Loveseat", "New Arrivals", 399, 4.8, sofa4),
    ],
  },
  {
    title: "Best Sellers",
    tag: "Hot",
    items: [
      item(5, "Accent Armchair", "Best Sellers", 229, 4.9, chair1),
      item(6, "Dining Chair", "Best Sellers", 89, 4.7, chair2),
      item(7, "Lounge Armchair", "Best Sellers", 249, 4.8, chair3),
      item(8, "Grey Armchair", "Best Sellers", 219, 4.9, chair4),
    ],
  },
  {
    title: "Living Room Favorites",
    tag: "Top",
    items: [
      item(9, "Cream Armchair", "Favorites", 279, 4.9, chair5),
      item(10, "Tufted Armchair", "Favorites", 299, 4.8, chair6),
      item(11, "Sage Armchair", "Favorites", 239, 4.7, chair7),
      item(12, "Mint Armchair", "Favorites", 219, 4.8, chair8),
    ],
  },
  {
    title: "Bedroom Essentials",
    tag: "New",
    items: [
      item(13, "Pedestal Side Table", "Essentials", 159, 4.9, table1),
      item(14, "Fluted Drum Table", "Essentials", 129, 4.6, table2),
      item(15, "Starburst Accent Table", "Essentials", 289, 4.7, table3),
      item(16, "Round Wood Table", "Essentials", 249, 4.8, table4),
    ],
  },
  {
    title: "Dining Collection",
    tag: "Sale",
    items: [
      item(17, "Stained Glass Lamp", "collection", 89, 4.8, lap1),
      item(18, "Pleated Shade Lamp", "collection", 65, 4.7, lap2),
      item(19, "Classic Table Lamp", "collection", 59, 4.6, lap3),
      item(20, "Floral Shade Lamp", "collection", 75, 4.8, lap4),
    ],
  },
  {
    title: "Office Picks",
    tag: "Top",
    items: [
      item(21, "Lavender Planter Vase", "Office Picks", 29, 4.8, accessories1),
      item(22, "White Ceramic Vase", "Office Picks", 35, 4.7, accessories2),
      item(23, "Pink Glass Vase", "Office Picks", 39, 4.6, accessories3),
      item(24, "Lily Floral Vase", "Office Picks", 45, 4.7, accessories4),
    ],
  },
];

export const products = rows.flatMap((row) => row.items);

const css = `
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap");
.banner { min-height:460px; display:flex; align-items:center; padding:0 6%; background-size:cover; background-position:center; font-family:"Poppins","Segoe UI",system-ui,sans-serif; }
.banner-text { max-width:460px; padding:32px; border-radius:20px; background:rgba(255,255,255,0.88); color:#26332c; }
.banner-text h1 { margin:0 0 12px; font-size:36px; line-height:1.2; }
.banner-text a { display:inline-block; padding:12px 28px; border-radius:999px; background:#3f6150; color:#fff; text-decoration:none; }
.cats { background:#fbf8f3; padding:100px 0 40px; font-family:"Poppins","Segoe UI",system-ui,sans-serif; color:#2f2a25; }
.cats-inner, .arrivals-inner { max-width:1800px; margin:0 auto; padding:0 clamp(20px,3.5vw,64px); }
.cats-title { display:flex; align-items:center; gap:28px; margin:0 0 40px; font-size:clamp(24px,2.2vw,34px); font-weight:600; text-align:center; }
.cats-title::before, .cats-title::after { content:""; flex:1; height:1px; background:linear-gradient(90deg,rgba(47,42,37,0),rgba(47,42,37,0.28)); }
.cats-title::after { transform:scaleX(-1); }
.cats-grid { display:grid; grid-template-columns:repeat(7,1fr); gap:clamp(14px,1.6vw,28px); }
.cat-card { display:block; padding:12px 12px 0; background:#fff; border-radius:22px; box-shadow:0 3px 14px rgba(60,45,30,0.1); color:inherit; text-decoration:none; transition:transform .25s ease; }
.cat-card:hover { transform:translateY(-3px); }
.cat-img { overflow:hidden; border-radius:16px; aspect-ratio:1/1; background:#efe6d8; }
.cat-img img { display:block; width:100%; height:100%; object-fit:cover; }
.cat-badge { position:relative; display:grid; place-items:center; width:42px; height:42px; margin:-21px auto 0; background:#fff; border:1px solid #e7dece; border-radius:50%; color:#3f6150; box-shadow:0 2px 6px rgba(0,0,0,0.14); }
.cat-name { display:block; padding:12px 4px 20px; font-size:clamp(15px,1.15vw,19px); font-weight:600; text-align:center; }
.rows { background:#fbf8f3; padding-bottom:88px; }
.arrivals { padding:96px 0 0; font-family:"Poppins","Segoe UI",system-ui,sans-serif; color:#2f2a25; }
.rows .arrivals:first-child { padding-top:80px; }
.arrivals-title { margin:0 0 24px; font-size:clamp(20px,1.6vw,26px); font-weight:600; }
.products-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:clamp(16px,1.8vw,32px); }
.product-card { padding:10px; background:#fdfaf4; border:1px solid #f1e9da; border-radius:24px; box-shadow:0 2px 12px rgba(60,45,30,0.04); transition:transform .3s ease; }
.product-card:hover { transform:translateY(-3px); }
.product-media { position:relative; overflow:hidden; border-radius:18px; aspect-ratio:4/3; background:#f7f2e8; }
.product-media img { display:block; width:100%; height:100%; padding:18px; box-sizing:border-box; object-fit:contain; mix-blend-mode:multiply; }
.product-tag { position:absolute; top:12px; left:12px; padding:5px 12px; border-radius:999px; background:#3f6150; color:#fff; font-size:11px; font-weight:600; }
.wish-btn { position:absolute; top:10px; right:10px; display:grid; place-items:center; width:36px; height:36px; padding:0; border:none; border-radius:50%; background:rgba(255,255,255,0.75); color:#2f2a25; cursor:pointer; }
.wish-btn.on { color:#d64550; }
.wish-btn.on svg { fill:currentColor; }
.product-info { display:flex; flex-direction:column; padding:14px 10px 8px; }
.product-cat { margin:0 0 4px; font-size:11px; font-weight:500; letter-spacing:1.2px; text-transform:uppercase; color:#8a8f7f; }
.product-name { margin:0 0 8px; font-size:clamp(16px,1.2vw,19px); font-weight:600; color:#26332c; }
.rating { display:flex; align-items:center; gap:8px; font-size:12.5px; font-weight:500; color:#7c8580; }
.stars { font-size:14px; letter-spacing:2px; color:#e9a100; }
.product-price { margin-top:12px; font-size:clamp(20px,1.6vw,24px); font-weight:700; color:#26332c; }
.product-price small { font-size:.55em; font-weight:500; color:#8a8f7f; }
.product-bottom { display:flex; gap:12px; margin-top:14px; padding-top:14px; border-top:1px dashed #e8dfcc; }
.view-btn, .cart-btn { flex:1; display:inline-flex; align-items:center; justify-content:center; gap:8px; padding:10px 16px; border:1px solid transparent; border-radius:999px; font:inherit; font-size:13px; font-weight:600; text-decoration:none; cursor:pointer; }
.view-btn { background:#f5f1e6; border-color:#ddd3bf; color:#26332c; }
.cart-btn { background:#3f6150; color:#fff; }
.cart-btn:hover, .cart-btn.added { background:#2f4b3d; }
@media (max-width:1200px) { .cats-grid { grid-template-columns:repeat(4,1fr); } .products-grid { grid-template-columns:repeat(2,1fr); } }
@media (max-width:800px) { .cats-grid { grid-template-columns:repeat(3,1fr); } }
@media (max-width:560px) { .cats { padding:36px 0 24px; } .cats-grid { grid-template-columns:repeat(2,1fr); gap:12px; } .products-grid { grid-template-columns:1fr; } }
`;

const icons = {
  home: <path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6" />,
  sofa: <path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 18v2M19 18v2" />,
  bed: <path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 9.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3" />,
  dining: <path d="M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 21V3c-2 2-3 5-3 8h3" />,
  office: <path d="M3 4h18v12H3zM8 20h8M12 16v4" />,
  kitchen: <path d="M4 3h16v18H4zM4 9h16M8 6h.1M12 6h.1M8 12h8v6H8z" />,
  decorative: <path d="M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12M12 15v6M9 21h6" />,
};

const Svg = ({ children, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
    <path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L21.5 8H6M10 20.5h.1M18 20.5h.1" />
  </Svg>
);

const CheckIcon = () => (
  <Svg size={17}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </Svg>
);

function ProductRow({ title, tag, items }) {
  const [added, setAdded] = useState(null);
  const { addToCart, isWished, toggleWish } = useCart();

  const handleAdd = (p) => {
    addToCart(p);
    setAdded(p.id);
    setTimeout(() => setAdded((cur) => (cur === p.id ? null : cur)), 1500);
  };

  return (
    <section className="arrivals">
      <div className="arrivals-inner">
        <h2 className="arrivals-title">{title}</h2>
        <div className="products-grid">
          {items.map((p) => (
            <article key={p.id} className="product-card">
              <div className="product-media">
                <img src={p.image} alt={p.name} />
                <span className="product-tag">{tag}</span>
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
                  <span className="stars" aria-hidden="true">★★★★★</span>
                  <span>{p.rating}</span>
                </div>
                <span className="product-price">${p.price}<small>.00</small></span>
                <div className="product-bottom">
                  <Link to="/product" state={{ product: p }} className="view-btn">View</Link>
                  <button type="button" className={`cart-btn ${added === p.id ? "added" : ""}`} onClick={() => handleAdd(p)}>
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

export default function Home() {
  return (
    <>
      <style>{css}</style>

      <section className="cats">
        <div className="cats-inner">
          <h2 className="cats-title">Shop by Category</h2>
          <div className="cats-grid">
            {categories.map((cat) => (
              <Link key={cat.name} to={cat.to} className="cat-card">
                <div className="cat-img">
                  <img src={cat.image} alt={cat.name} />
                </div>
                <span className="cat-badge">
                  <Svg size={20}>{icons[cat.icon]}</Svg>
                </span>
                <span className="cat-name">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="rows">
        {rows.map((row) => (
          <ProductRow key={row.title} title={row.title} tag={row.tag} items={row.items} />
        ))}
      </div>
    </>
  );
}


