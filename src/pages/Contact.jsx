import React from "react";
import contactImg from "../images/living-banner1.jpg";
import myPhoto from "../images/Nary.jpg";

const EMAIL = "ponnary.wu@gmail.com";
const FACEBOOK = "https://www.facebook.com/na.ry.391113";
const details = [
  { title: "Email", text: EMAIL },
  { title: "Phone", text: "097 45 40 557" },
  { title: "Showroom", text: "Your street address, Phnom Penh" },
  { title: "Opening hours", text: "Monday to Saturday: 8:00 AM to 6:00 PM\nSunday: 8:00 AM to 7:00 PM" },
];

export default function Contact() {
  const [status, setStatus] = React.useState("");
  const [error, setError] = React.useState("");
  const [sending, setSending] = React.useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    setStatus("");
    setError("");
    setSending(true);
    try {
      const res = await fetch("http://localhost:4000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      setStatus("Success! Thank you for your message.");
      form.reset();
    } catch {
      setError("Your message was not sent. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="contact">
      <style>{css}</style>

      <div className="contact-wrap">
        <h1>Contact us</h1>
        <p className="contact-lead">
          Have a question about a product or your order? Send us a message.
        </p>

        <div className="contact-grid">
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Your name
              <input name="name" type="text" maxLength={100} required />
            </label>
            <label>
              Your email
              <input name="email" type="email" maxLength={150} required />
            </label>
            <label>
              Message
              <textarea name="message" rows="6" required />
            </label>
            <button type="submit" disabled={sending}>
              {sending ? "Sending..." : "Send message"}
            </button>
            {error && <p role="alert" style={{ color: "#a33", margin: 0 }}>{error}</p>}
            <div role="status">
              {status && (
                <p className="contact-success">
                  <span aria-hidden="true">✓</span>
                  {status}
                </p>
              )}
            </div>
          </form>

          <aside>
            <img src={contactImg} alt="Living room furniture" />
            <div className="contact-me">
              <img src={myPhoto} alt="Portrait of the owner" />
              <strong>Nary</strong>
              <p>
                Hi, I'm Nary. If you have a question, a problem with your order
                or some feedback, please send me a message. I'm happy to help
                and will reply as soon as I can 💗
              </p>
              <a className="contact-fb" href={FACEBOOK} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                  <path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z" />
                </svg>
                Facebook
              </a>
            </div>
            <dl>
              {details.map((d) => (
                <div key={d.title}>
                  <dt>{d.title}</dt>
                  <dd>{d.text}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </main>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Source+Serif+4:wght@700&display=swap');

.contact { background:#faf7f2; color:#26302b; font-family:'DM Sans',sans-serif; line-height:1.6; }
.contact * { box-sizing:border-box; }
.contact-wrap { max-width:1180px; margin:0 auto; padding:72px 24px; }
.contact h1 { font-family:'Source Serif 4',serif; color:#35574a; font-size:clamp(2.3rem,5vw,3.8rem); line-height:1.2; margin:0 0 12px; }
.contact-lead { margin:0 0 40px; font-size:1.1rem; }
.contact-grid { display:grid; grid-template-columns:1.2fr 1fr; gap:56px; align-items:start; }
.contact-form { display:grid; gap:20px; background:#f0e5d8; padding:32px; border-radius:16px; }
.contact-form label { display:grid; gap:8px; font-weight:500; }
.contact-form input, .contact-form textarea { width:100%; font:inherit; padding:12px 16px; border:1px solid #d8cabb; border-radius:10px; background:#fff; color:#26302b; }
.contact-form textarea { resize:vertical; }
.contact-form button { justify-self:start; font:inherit; font-weight:700; padding:14px 32px; border:0; border-radius:999px; background:#4a6b5a; color:#fff; cursor:pointer; }
.contact-form button:hover { background:#35574a; }
.contact :focus-visible { outline:3px solid #35574a; outline-offset:2px; }
.contact aside > img { width:100%; height:260px; object-fit:cover; border-radius:160px 160px 12px 12px; }
.contact-success { display:flex; align-items:center; gap:12px; margin:0; padding:14px 18px; background:#e4eee6; border:1px solid #a9c4b1; border-radius:12px; color:#2b4a3c; font-weight:500; }
.contact-success span { display:grid; place-items:center; flex-shrink:0; width:28px; height:28px; border-radius:50%; background:#35574a; color:#fff; font-weight:700; }
.contact-me { display:flex; flex-direction:column; align-items:center; margin-top:-70px; position:relative; }
.contact-me img { width:140px; height:140px; border-radius:50%; object-fit:cover; border:5px solid #faf7f2; outline:2px solid #35574a; margin-bottom:12px; }
.contact-me strong { font-size:1.2rem; color:#35574a; }
.contact-me p { max-width:40ch; text-align:center; margin:8px 0 0; }
.contact-fb { display:inline-flex; align-items:center; gap:8px; margin-top:12px; padding:9px 20px; border:1px solid #35574a; border-radius:999px; color:#35574a; text-decoration:none; font-weight:700; }
.contact-fb:hover { background:#35574a; color:#fff; }
.contact dl { margin:16px 0 0; }
.contact dl div { padding:12px 0; border-bottom:1px solid #e3d6c6; }
.contact dt { font-weight:700; color:#35574a; }
.contact dd { margin:0; white-space:pre-line; }

@media (max-width:800px) {
  .contact-wrap { padding:48px 20px; }
  .contact-grid { grid-template-columns:1fr; gap:32px; }
  .contact-form { padding:24px; }
}
`;



