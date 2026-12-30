import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const Icon = ({ children, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export default function AccountMenu() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const box = useRef(null);

  useEffect(() => {
    fetch("http://localhost:4000/api/me", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then(setUser)
      .catch(() => setUser(null));
  }, []);

  // Close when clicking outside or pressing Escape
  useEffect(() => {
    if (!open) return;
    const click = (e) => !box.current.contains(e.target) && setOpen(false);
    const key = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", click);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", click);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  function logout() {
    localStorage.removeItem("token");
    sessionStorage.setItem("loggedOut", "1");
    window.location.assign("/");
  }

  const initials = (user?.full_name || "?")
    .trim().split(/\s+/).slice(0, 2).map((w) => w[0].toUpperCase()).join("");

  return (
    <div className="acc" ref={box}>
      <style>{css}</style>

      <button type="button" className="acc-toggle" aria-label="Account"
              aria-expanded={open} onClick={() => setOpen(!open)}>
        <Icon size={26}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4.400 3.600-7 8-7s8 2.600 8 7" />
        </Icon>
      </button>

      {open && (
        <div className="acc-card">
          <div className="acc-head">
            <span className="acc-avatar">{initials}</span>
            <strong>{user?.full_name || "My account"}</strong>
            <small>{user?.email}</small>
          </div>

          <div className="acc-links">
            <Link to="/wishlist" onClick={() => setOpen(false)}>
              <Icon><path d="M12 21s-8-5.200-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 10c0 5.800-8 11-8 11Z" /></Icon>
              My favorites
            </Link>
            <Link to="/cart" onClick={() => setOpen(false)}>
              <Icon><path d="M2 3h3l2.600 12.200a2 2 0 0 0 2 1.600h8.200a2 2 0 0 0 2-1.500L21.500 8H6M10 20.500h.01M18 20.500h.01" /></Icon>
              My cart
            </Link>
          </div>

          <button type="button" className="acc-out" onClick={logout}>
            <Icon><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" /></Icon>
            Log out
          </button>
        </div>
      )}
    </div>
  );
}

const css = `
.acc { position:relative; display:inline-flex; font-family:"DM Sans",sans-serif; }
.acc-toggle { display:grid; place-items:center; padding:0; border:0; background:none; color:inherit; cursor:pointer; }
.acc-card { position:absolute; top:44px; right:-12px; width:270px; z-index:200; overflow:hidden; background:#fbf8f4; border:1px solid #e8ddce; border-radius:20px; box-shadow:0 18px 40px rgba(47,42,37,.18); animation:acc-in .18s ease; }
.acc-head { display:flex; flex-direction:column; align-items:center; gap:4px; padding:22px 16px 18px; background:#34574a; color:#fff; text-align:center; overflow-wrap:anywhere; }
.acc-avatar { display:grid; place-items:center; width:56px; height:56px; margin-bottom:6px; border-radius:50%; background:#f3ece0; color:#34574a; font-size:20px; font-weight:700; }
.acc-head strong { font-size:17px; }
.acc-head small { font-size:13px; opacity:.8; }
.acc-links { display:grid; padding:8px; }
.acc .acc-links a { display:flex; align-items:center; gap:12px; padding:11px 12px; border-radius:12px; color:#2f2a25; font-weight:500; text-decoration:none; }
.acc .acc-links a:hover { background:#f0e5d8; }
.acc-out { display:flex; align-items:center; justify-content:center; gap:8px; width:calc(100% - 24px); margin:0 12px 12px; padding:11px; border:1px solid #e3b9b4; border-radius:999px; background:#fff; color:#b23b34; font:inherit; font-weight:700; cursor:pointer; }
.acc-out:hover { background:#b23b34; border-color:#b23b34; color:#fff; }
.acc button:focus-visible, .acc a:focus-visible { outline:2px solid #34574a; outline-offset:2px; }
@keyframes acc-in { from { opacity:0; transform:translateY(-6px); } }
@media (prefers-reduced-motion:reduce) { .acc-card { animation:none; } }
`;



