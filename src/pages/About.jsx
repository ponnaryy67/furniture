import React from "react";
import { Link } from "react-router-dom";
import storyImg from "../images/living-1.jpg";
import workshopImg from "../images/living-2.jpg";

const images = {
  story: storyImg,
  workshop: workshopImg,
};

const values = [
  {
    title: "Quality materials",
    text: "We choose solid, durable materials so your furniture stays strong through daily life.",
  },
  {
    title: "Comfort first",
    text: "A sofa or bed should feel as good as it looks. We check comfort before style.",
  },
  {
    title: "Timeless design",
    text: "Clean shapes and calm colors that fit your home today and years from now.",
  },
];

const rooms = [
  "Living Room",
  "Bedroom",
  "Dining Room",
  "Office",
  "Kitchen",
  "Decorative",
];

function Photo({ src, alt }) {
  return src ? (
    <img className="about-photo" src={src} alt={alt} />
  ) : (
    <div className="about-photo about-placeholder">{alt}</div>
  );
}

export default function About() {
  return (
    <main className="about">
      <style>{css}</style>

      <section className="about-wrap about-intro">
        <h1>Furniture made for the way you live</h1>
        <p>
          We help you create a home that feels warm, comfortable and truly yours,
          with pieces for every room.
        </p>
      </section>

      <section className="about-wrap about-split">
        <Photo src={images.story} alt="Living room photo" />
        <div>
          <h2>Our story</h2>
          <p>
            We started with a simple idea: beautiful furniture should be easy to
            find and comfortable to live with.
          </p>
          <p>
            Today we bring together sofas, beds, tables and decor that work well
            together, so you can furnish your home with confidence.
          </p>
        </div>
      </section>

      <section className="about-band">
        <div className="about-wrap">
          <h2>What we care about</h2>
          <div className="about-values">
            {values.map((v) => (
              <article key={v.title}>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-wrap about-split about-reverse">
        <Photo src={images.workshop} alt="Showroom or workshop photo" />
        <div>
          <h2>For every room</h2>
          <p>Find pieces that match your space and your style.</p>
          <ul className="about-rooms">
            {rooms.map((room) => (
              <li key={room}>{room}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about-wrap about-cta">
        <h2>Ready to make your home beautiful?</h2>
        <div className="about-buttons">
          <Link className="about-btn primary" to="/">
            Shop collection
          </Link>
          <Link className="about-btn" to="/contact">
            Contact us
          </Link>
        </div>
      </section>
    </main>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Source+Serif+4:wght@600;700&display=swap');

.about { background:#faf7f2; color:#26302b; font-family:'DM Sans',sans-serif; line-height:1.7; }
.about *, .about *::before, .about *::after { box-sizing:border-box; }
.about h1, .about h2, .about h3 { font-family:'Source Serif 4',serif; color:#35574a; line-height:1.2; margin:0 0 16px; }
.about h1 { font-size:clamp(2.3rem,5vw,3.8rem); max-width:14ch; }
.about h2 { font-size:clamp(1.7rem,3vw,2.3rem); }
.about h3 { font-size:1.3rem; }
.about p { margin:0 0 16px; font-size:1.05rem; }
.about-wrap { max-width:1180px; margin:0 auto; padding:72px 24px; }

.about-intro { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:24px; padding-bottom:0; }
.about-intro p { max-width:42ch; }

.about-split { display:grid; grid-template-columns:1fr 1fr; gap:64px; align-items:center; }
.about-reverse .about-photo { order:2; }
.about-photo { width:100%; height:420px; object-fit:cover; border-radius:200px 200px 12px 12px; }
.about-placeholder { display:grid; place-items:center; background:#f0e5d8; color:#35574a; }

.about-band { background:#f0e5d8; }
.about-values { display:grid; grid-template-columns:repeat(3,1fr); gap:40px; margin-top:32px; }
.about-values article { border-top:2px solid #35574a; padding-top:20px; }

.about-rooms { list-style:none; padding:0; display:grid; grid-template-columns:1fr 1fr; column-gap:24px; }
.about-rooms li { padding:12px 0; border-bottom:1px solid #e3d6c6; font-weight:500; }

.about-cta { text-align:center; }
.about-buttons { display:flex; flex-wrap:wrap; justify-content:center; gap:16px; margin-top:24px; }
.about-btn { padding:14px 32px; border-radius:999px; border:1px solid #b9ada0; color:#26302b; text-decoration:none; font-weight:700; }
.about-btn.primary { background:#4a6b5a; border-color:#4a6b5a; color:#fff; }
.about-btn:hover { border-color:#35574a; }
.about-btn.primary:hover { background:#35574a; }
.about-btn:focus-visible { outline:3px solid #35574a; outline-offset:3px; }

@media (max-width:800px) {
  .about-wrap { padding:48px 20px; }
  .about-split, .about-values { grid-template-columns:1fr; gap:32px; }
  .about-reverse .about-photo { order:0; }
  .about-photo { height:320px; }
}
`;


