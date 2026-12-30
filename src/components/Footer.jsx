import { useState } from "react";
import { Link } from "react-router-dom";

const css = `
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap");

.site-footer {
  background: #f3ece0;
  color: #26332c;
  font-family: "Poppins", sans-serif;
  border-top: 1px solid #e6dcc8;
  padding: 64px clamp(20px, 4vw, 64px) 28px;
}

.footer-inner {
  max-width: 1800px;
  margin: 0 auto;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1.3fr;
  gap: clamp(28px, 4vw, 56px);
  padding-bottom: 48px;
  border-bottom: 1px solid #e2d7c2;
}

.footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: #26332c;
  font-weight: 700;
  font-size: 20px;
  margin-bottom: 14px;
}

.footer-logo-mark {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1.5px solid #26332c;
  display: grid;
  place-items: center;
  background: #fbf8f3;
}

.footer-desc {
  margin: 0 0 20px;
  max-width: 340px;
  font-size: 14px;
  line-height: 1.65;
  color: #5a544c;
}

.footer-socials {
  display: flex;
  gap: 10px;
}

.footer-social-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid #d7ccb6;
  background: #fbf8f3;
  color: var(--icon-color, #26332c);
  display: grid;
  place-items: center;
  text-decoration: none;
  transition: background 0.2s, color 0.2s, border-color 0.2s;
}

.footer-social-btn:hover {
  background: var(--hover-bg, #3f6150);
  border-color: var(--hover-bg, #3f6150);
  color: #fff;
}

.footer-heading {
  margin: 0 0 16px;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: #26332c;
}

.footer-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
}

.footer-links a {
  text-decoration: none;
  font-size: 14px;
  color: #5a544c;
  transition: color 0.2s;
}

.footer-links a:hover {
  color: #3f6150;
}

.footer-newsletter p {
  margin: 0 0 14px;
  font-size: 14px;
  line-height: 1.6;
  color: #5a544c;
}

.footer-form {
  display: flex;
  gap: 8px;
}

.footer-input {
  flex: 1;
  min-width: 0;
  padding: 11px 16px;
  border-radius: 999px;
  border: 1px solid #d7ccb6;
  background: #fbf8f3;
  color: #26332c;
  font: inherit;
  font-size: 13.5px;
  outline: none;
}

.footer-input:focus {
  border-color: #3f6150;
}

.footer-submit {
  padding: 11px 22px;
  border-radius: 999px;
  border: none;
  background: #3f6150;
  color: #fff;
  font: inherit;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.footer-submit:hover {
  background: #2f4b3d;
}

.footer-status {
  margin: 12px 0 0;
  padding: 10px 14px;
  border-radius: 12px;
  background: #e6efe9;
  border: 1px solid #b8d0c2;
  color: #264838;
  font-size: 13px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
}

.footer-status-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px 8px;
  border-radius: 999px;
  background: #3f6150;
  color: #fff;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.3px;
}

/* PAYMENT METHODS */
.footer-payments {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px dashed #dcd0ba;
}

.footer-payments-label {
  display: block;
  margin-bottom: 10px;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: #6b645b;
}

.payment-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.payment-card {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  padding: 0 16px;
  border-radius: 7px;
  font-family: "Poppins", sans-serif;
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: 0.3px;
  cursor: pointer;
  user-select: none;
  border: none;
  transition: transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease;
}

.payment-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.16);
  filter: brightness(1.06);
}

.payment-card--aba {
  background: #005a7d;
  color: #ffffff;
}

.payment-card--wing {
  background: #b2d235;
  color: #1e2923;
}

.payment-card--acleda {
  background: #173a73;
  color: #ffffff;
}

.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 22px;
  font-size: 13px;
  color: #6b645b;
}

.footer-legal {
  display: flex;
  gap: 20px;
}

.footer-legal a {
  color: inherit;
  text-decoration: none;
}

.footer-legal a:hover {
  color: #3f6150;
}

@media (max-width: 960px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 560px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }
  .footer-form {
    flex-direction: column;
  }
  .footer-submit {
    width: 100%;
  }
}
`;

const shopLinks = [
  { label: "Living Room", to: "/living" },
  { label: "Bedroom", to: "/bedroom" },
  { label: "Dining Room", to: "/dining" },
  { label: "Office", to: "/office" },
  { label: "Kitchen", to: "/kitchen" },
  { label: "Decorative", to: "/decorative" },
];

const companyLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Wishlist", to: "/wishlist" },
  { label: "Cart", to: "/cart" },
];

const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H6v3.2h2.8V21h4.7z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const TikTokIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.6 6.8a4.8 4.8 0 0 1-3.1-1.1V15a5.5 5.5 0 1 1-5.5-5.5c.3 0 .6 0 .9.1v2.8a2.7 2.7 0 1 0 1.9 2.6V3h2.7a4.8 4.8 0 0 0 3.1 3.8z" />
  </svg>
);

const TelegramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M21.2 4.6 2.8 11.7c-1.2.5-1.2 1.2-.2 1.5l4.7 1.5 11-6.9c.5-.3 1-.1.6.2l-8.9 8-.3 4.9c.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.5c.3-1.2-.4-1.7-1.2-1.3z" />
  </svg>
);

const socialLinks = [
  { name: "Facebook", href: "#facebook", Icon: FacebookIcon, color: "#60a5fa", hoverBg: "#60a5fa" },
  { name: "Instagram", href: "#instagram", Icon: InstagramIcon, color: "#f87171", hoverBg: "#f87171" },
  { name: "TikTok", href: "#tiktok", Icon: TikTokIcon, color: "#52525b", hoverBg: "#52525b" },
  { name: "Telegram", href: "#telegram", Icon: TelegramIcon, color: "#7dd3fc", hoverBg: "#7dd3fc" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("Thanks for subscribing to our latest arrivals.");
    setEmail("");
  };

  return (
    <footer className="site-footer">
      <style>{css}</style>

      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <Link to="/home" className="footer-brand">
              <span className="footer-logo-mark" aria-hidden="true">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3" />
                  <path d="M3 13a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v2h10v-2a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4Z" />
                  <path d="M6 18v2" />
                  <path d="M18 18v2" />
                </svg>
              </span>
              <span>Casa &amp; Co.</span>
            </Link>
            <p className="footer-desc">
              Thoughtfully crafted sofas, tables, and storage pieces designed for
              warm, everyday living.
            </p>
            <div className="footer-socials" aria-label="Social links">
              {socialLinks.map(({ name, href, Icon, color, hoverBg }) => (
                <a
                  key={name}
                  href={href}
                  className="footer-social-btn"
                  aria-label={name}
                  title={name}
                  style={{ "--icon-color": color, "--hover-bg": hoverBg }}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="footer-heading">Shop</h2>
            <ul className="footer-links">
              {shopLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Company</h2>
            <ul className="footer-links">
              {companyLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-newsletter">
            <h2 className="footer-heading">Stay in the Loop</h2>
            <p>Get seasonal offers, restock alerts, and interior ideas.</p>
            <form className="footer-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                className="footer-input"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
              />
              <button type="submit" className="footer-submit">
                Join
              </button>
            </form>

            {status && (
              <div className="footer-status" role="status">
                <span className="footer-status-badge">Subscribed</span>
                <span>{status}</span>
              </div>
            )}

            <div className="footer-payments">
              <span className="footer-payments-label">We Accept</span>
              <div className="payment-strip" aria-label="Accepted payment methods">
                <span className="payment-card payment-card--aba" title="ABA Pay">
                  ABA
                </span>
                <span className="payment-card payment-card--wing" title="Wing">
                  Wing
                </span>
                <span className="payment-card payment-card--acleda" title="ACLEDA">
                  ACLEDA
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2027 Casa &amp; Co. All rights reserved.</span>
          <div className="footer-legal">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}


