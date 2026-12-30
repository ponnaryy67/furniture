import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CartBadge, useCart } from "../context/CartContext";
import LOGO_URL from "../images/58af20a1-3c6e-4680-9809-5eec9646c75b_removalai_preview.png";
import banner1 from "../images/furni-banner1.jpg";
import banner2 from "../images/furni-banner2.jpg";
import banner3 from "../images/furni-banner3.jpg";
import SearchBar from "./SearchBar.jsx";
import AccountMenu from "./AccountMenu";

const mainLinks = [
  { name: "Home", to: "/home" },
  { name: "About", to: "/about" },
  { name: "Contact", to: "/contact" },
];

const categories = [
  { name: "Living Room", to: "/living" },
  { name: "Bedroom", to: "/bedroom" },
  { name: "Dining Room", to: "/dining" },
  { name: "Office", to: "/office" },
  { name: "Kitchen", to: "/kitchen" },
  { name: "Decorative", to: "/decor" },
];

const slides = [
  { image: banner1, title: "Make Your Home Beautiful", text: "Discover furniture that brings comfort and style to your home." },
  { image: banner2, title: "Comfort for Every Room", text: "Sofas, beds and tables made to last, at prices you will like." },
  { image: banner3, title: "New Arrivals Are Here", text: "Fresh designs for every room, from the kitchen to the bedroom." },
];

const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Roboto:wght@400;500;700&family=Source+Serif+4:wght@700&display=swap');
body { margin: 0; }
.site-header { --bg:#efe6d8; --ink:#2f2a25; --muted:#8a8fa3; box-sizing:border-box; display:grid; grid-template-columns:auto 1fr auto; align-items:center; gap:32px; padding:20px 60px 20px 30px; background:var(--bg); color:var(--ink); font-family:"DM Sans",sans-serif; position:sticky; top:0; z-index:100; }
.site-header a { color:inherit; text-decoration:none; }
.logo { display:block; }
.logo img { display:block; height:120px; width:auto; margin:-14px 0 -14px -10px; }
.site-header .menu-btn { display:none; }
.nav-area { display:flex; flex-direction:column; align-items:center; gap:22px; }
.nav-main, .nav-categories { display:flex; gap:36px; }
.nav-main a, .nav-categories a { font-weight:500; font-size:17px; white-space:nowrap; padding-bottom:3px; border-bottom:2px solid transparent; transition:border-color .2s; }
.nav-main a.active, .nav-categories a.active, .nav-main a:hover, .nav-categories a:hover { border-bottom-color:var(--ink); }
.actions, .icons { display:flex; align-items:center; gap:22px; }
.search { display:flex; align-items:center; gap:8px; width:270px; height:42px; padding:0 16px; box-sizing:border-box; background:#fff; border:1px solid #d9d2c6; border-radius:999px; color:var(--ink); }
.search input { flex:1; min-width:0; border:none; outline:none; background:transparent; font:inherit; font-size:14px; color:var(--ink); }
.search input::placeholder { color:var(--muted); }
.search:focus-within { border-color:var(--ink); }
.icon-btn { display:grid; place-items:center; padding:0; border:none; background:none; color:var(--ink); cursor:pointer; }
.icon-btn:hover { opacity:.65; }
.icon-btn:focus-visible, .site-header a:focus-visible { outline:2px solid var(--ink); outline-offset:4px; }
@media not all and (max-width:1150px) { .site-header .menu-btn { display:none; } }

.hero { position:relative; width:100%; height:clamp(360px,34vw,560px); overflow:hidden; background:#f3e6da; font-family:"Roboto","Segoe UI",system-ui,sans-serif; }
.hero-track { display:flex; height:100%; transition:transform .7s cubic-bezier(.65,0,.35,1); }
.hero-slide { position:relative; flex:0 0 100%; height:100%; overflow:hidden; }
.hero-slide img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:center; transform:scale(1.06); transition:transform 4.5s ease-out; }
.hero-slide.active img { transform:scale(1); }
.hero-slide::before { content:""; position:absolute; inset:0; z-index:1; background:linear-gradient(90deg, rgba(246,236,225,.96) 0%, rgba(246,236,225,.82) 24%, rgba(246,236,225,0) 50%); }
.hero-copy { position:relative; z-index:2; box-sizing:border-box; max-width:560px; height:100%; display:flex; flex-direction:column; justify-content:center; padding:0 0 30px 80px; }
.hero-slide.active .hero-title, .hero-slide.active .hero-text, .hero-slide.active .hero-buttons { animation:fadeUp .6s ease both; }
.hero-slide.active .hero-text { animation-delay:.1s; }
.hero-slide.active .hero-buttons { animation-delay:.2s; }
@keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
.hero-title { margin:0 0 16px; font-family:"Source Serif 4",Georgia,serif; font-size:clamp(32px,3.6vw,56px); line-height:1.12; font-weight:700; color:#35574a; }
.hero-text { margin:0 0 28px; max-width:340px; font-size:18px; line-height:1.5; color:#1f2a24; }
.hero-buttons { display:flex; flex-wrap:wrap; gap:14px; }
.hero-btn { padding:13px 28px; border-radius:999px; font:inherit; font-size:15px; font-weight:700; cursor:pointer; transition:background .2s, color .2s, border-color .2s; }
.hero-btn.primary { background:#4a6b5a; border:1.5px solid #4a6b5a; color:#fff; }
.hero-btn.primary:hover { background:#3b574a; border-color:#3b574a; }
.hero-btn.outline { background:rgba(255,255,255,.55); border:1.5px solid rgba(47,42,37,.4); color:#1f2a24; }
.hero-btn.outline:hover { background:#fff; border-color:#1f2a24; }
.hero-dots { position:absolute; left:80px; bottom:24px; z-index:3; display:flex; gap:8px; }
.hero-dot { width:9px; height:9px; padding:0; border:none; border-radius:999px; background:rgba(37,64,47,.3); cursor:pointer; transition:width .3s, background .3s; }
.hero-dot.active { width:28px; background:#35574a; }
.hero-btn:focus-visible, .hero-dot:focus-visible { outline:2px solid #25402f; outline-offset:3px; }

/* small laptop */
@media (max-width:1400px) {
  .site-header { gap:16px; padding:16px 20px; }
  .nav-main, .nav-categories { gap:16px; }
  .actions, .icons { gap:14px; }
  .search { width:180px; }
}

/* tablet and phone */
@media (max-width:1150px) {
  .site-header { grid-template-columns:auto 1fr auto; gap:10px 12px; padding:10px 16px 12px; }
  .site-header .menu-btn { display:grid; grid-column:1; grid-row:1; width:40px; height:40px; }
  .logo { grid-column:2; grid-row:1; justify-self:start; }
  .logo img { height:64px; margin:-6px 0; }
  .actions { display:contents; }
  .icons { grid-column:3; grid-row:1; gap:18px; }
  .search-wrap { grid-column:1 / -1; grid-row:2; min-width:0; }
  .search-wrap > *, .search-wrap .search { width:100%; }
  .nav-area { display:none; grid-column:1 / -1; grid-row:3; align-items:stretch; gap:0; max-height:calc(100vh - 160px); overflow-y:auto; }
  .nav-area.open { display:flex; }
  .nav-main, .nav-categories { flex-direction:column; gap:0; }
  .nav-categories { border-top:1px solid #d9cdb8; margin-top:6px; padding-top:6px; }
  .nav-main a, .nav-categories a { padding:12px 8px; border:0; border-radius:8px; }
  .nav-main a.active, .nav-categories a.active { background:#fbf8f3; }
}

@media (max-width:800px) {
  .hero { height:420px; }
  .hero-slide::before { background:rgba(246,236,225,.8); }
  .hero-copy { padding:0 24px 30px; }
  .hero-text { font-size:16px; }
  .hero-dots { left:24px; }
}
@media (max-width:380px) {
  .hero-btn { padding:11px 18px; }
  .icons { gap:14px; }
}
@media (prefers-reduced-motion:reduce) {
  .hero-track, .hero-slide img { transition:none; }
  .hero-slide.active .hero-title, .hero-slide.active .hero-text, .hero-slide.active .hero-buttons { animation:none; }
}
`;

const Icon = ({ children, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const HeartIcon = () => (
  <Icon>
    <path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11Z" />
  </Icon>
);

const CartIcon = () => (
  <Icon>
    <path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L21.5 8H6" />
    <circle cx="10" cy="20.5" r="1.2" />
    <circle cx="18" cy="20.5" r="1.2" />
  </Icon>
);

const badge = { position: "absolute", top: -8, right: -10, minWidth: 18, height: 18, borderRadius: 999, background: "#d64550", color: "#fff", fontSize: 11, fontWeight: 700, lineHeight: "18px", textAlign: "center" };

function Banner() {
  const [current, setCurrent] = useState(0);

  // change slides every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Featured offers">
      <div className="hero-track" style={{ transform: `translateX(-${current * 100}%)` }}>
        {slides.map((slide, i) => (
          <div key={slide.title} className={`hero-slide ${i === current ? "active" : ""}`} aria-hidden={i !== current}>
            <img src={slide.image} alt="" />
            <div className="hero-copy">
              <h2 className="hero-title">{slide.title}</h2>
              <p className="hero-text">{slide.text}</p>
              <div className="hero-buttons">
                <button type="button" className="hero-btn primary">Shop Collection →</button>
                <button type="button" className="hero-btn outline">Explore More</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="hero-dots">
        {slides.map((slide, i) => (
          <button key={slide.title} type="button" className={`hero-dot ${i === current ? "active" : ""}`} aria-label={`Show slide ${i + 1}`} onClick={() => setCurrent(i)} />
        ))}
      </div>
    </section>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const { wishlist } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  // close the menu when the page changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <style>{css}</style>

      <header className="site-header">
        <button type="button" className="icon-btn menu-btn" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <Icon size={26}>
            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </Icon>
        </button>

        <Link to="/home" className="logo" aria-label="Fashion Store home">
          <img src={LOGO_URL} alt="Fashion Store" />
        </Link>

        <div className={`nav-area ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(false)}>
          <nav className="nav-main" aria-label="Main">
            {mainLinks.map((link) => (
              <NavLink key={link.name} to={link.to} end className={({ isActive }) => (isActive ? "active" : "")}>
                {link.name}
              </NavLink>
            ))}
          </nav>
          <nav className="nav-categories" aria-label="Categories">
            {categories.map((cat) => (
              <NavLink key={cat.name} to={cat.to} className={({ isActive }) => (isActive ? "active" : "")}>
                {cat.name}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="actions">
          <div className="search-wrap">
            <SearchBar />
          </div>

          <div className="icons">
            <AccountMenu />

            <Link to="/wishlist" className="icon-btn" aria-label="Wishlist">
              <span style={{ position: "relative", display: "inline-flex" }}>
                <HeartIcon />
                {wishlist.length > 0 && <span style={badge}>{wishlist.length}</span>}
              </span>
            </Link>

            <Link to="/cart" className="icon-btn" aria-label="Cart">
              <span style={{ position: "relative", display: "inline-flex" }}>
                <CartIcon />
                <CartBadge />
              </span>
            </Link>
          </div>
        </div>
      </header>

      {pathname === "/home" && <Banner />}
    </>
  );
}


