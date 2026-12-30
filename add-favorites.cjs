// Run from your project folder:  node add-favorites.cjs
const fs = require("fs");
const path = require("path");
const PAGE = "import { Link } from \"react-router-dom\";\nimport { useCart } from \"../context/CartContext\";\n\nexport default function Wishlist() {\n  const { wishlist, toggleWish, addToCart } = useCart();\n\n  return (\n    <main className=\"wish-page\">\n      <style>{css}</style>\n      <h1>Your favorites</h1>\n      {wishlist.length === 0 ? (\n        <p>No favorites yet. <Link to=\"/\">Browse products</Link></p>\n      ) : (\n        <div className=\"wish-grid\">\n          {wishlist.map((p) => (\n            <article key={p.name}>\n              <img src={p.image} alt={p.name} />\n              <h3>{p.name}</h3>\n              <strong>${p.price.toFixed(2)}</strong>\n              <div>\n                <Link to=\"/product\" state={{ product: p }}>View</Link>\n                <button type=\"button\" onClick={() => addToCart(p)}>Add to Cart</button>\n                <button type=\"button\" onClick={() => toggleWish(p)}>Remove</button>\n              </div>\n            </article>\n          ))}\n        </div>\n      )}\n    </main>\n  );\n}\n\nconst css = `\n.wish-page { max-width:1240px; margin:0 auto; padding:48px 20px; min-height:60vh; font-family:\"Poppins\",sans-serif; color:#26332c; }\n.wish-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(260px,1fr)); gap:24px; }\n.wish-grid article { padding:14px; background:#fdfaf4; border:1px solid #f1e9da; border-radius:24px; }\n.wish-grid img { width:100%; aspect-ratio:4/3; object-fit:contain; background:#f7f2e8; border-radius:18px; }\n.wish-grid h3 { margin:12px 0 4px; }\n.wish-grid article div { display:flex; flex-wrap:wrap; gap:8px; margin-top:12px; }\n.wish-grid article div > * { padding:9px 14px; border:1px solid #3f6150; border-radius:999px; background:#f5f1e6; color:#26332c; font:inherit; font-size:13px; font-weight:600; text-decoration:none; cursor:pointer; }\n`;\n";

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : /\.(jsx|js)$/.test(e.name) ? [path.join(dir, e.name)] : [],
  );
const read = (f) => fs.readFileSync(f, "utf8");
function save(file, code) {
  if (fs.existsSync(file)) fs.copyFileSync(file, file + ".bak");
  fs.writeFileSync(file, code);
  console.log("FIXED: " + file);
}
const rel = (file, target) => {
  const r = path.relative(path.dirname(file), target).replace(/\\/g, "/");
  return r.startsWith(".") ? r : "./" + r;
};

// 1. favorites page
if (!fs.existsSync("src/pages/Wishlist.jsx")) save("src/pages/Wishlist.jsx", PAGE);

// 2. shared favorites list
const ctx = "src/context/CartContext.jsx";
let code = read(ctx);
if (!code.includes("toggleWish")) {
  const next = code
    .replace(/const count = cart\.reduce/, `const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("wishlist")) || [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);
  const isWished = (p) => wishlist.some((x) => x.name === p.name);
  const toggleWish = (p) =>
    setWishlist((list) =>
      list.some((x) => x.name === p.name) ? list.filter((x) => x.name !== p.name) : [...list, p],
    );

  const count = cart.reduce`)
    .replace(/value=\{\{ /, "value={{ wishlist, isWished, toggleWish, ");
  if (next.includes("value={{ wishlist") && next.includes("const toggleWish")) save(ctx, next);
  else console.log("NOT CHANGED: " + ctx);
}

// 3. heart buttons on every page
for (const file of walk("src")) {
  code = read(file);
  if (!code.includes("setWished")) continue;
  let next = code
    .replace(/const toggleWish = \(id\) =>\s*setWished\([\s\S]*?\[\.\.\.\w+, id\],?\s*\);/, "")
    .replace(/const \[wished, setWished\] = useState\(\[\]\);/, "const { isWished, toggleWish } = useCart();")
    .replace(/wished\.includes\((\w+)\.id\)/g, "isWished($1)")
    .replace(/toggleWish\((\w+)\.id\)/g, "toggleWish($1)");
  if (/setWished|\bwished\b/.test(next)) {
    console.log("NOT CHANGED, code looks different: " + file);
    continue;
  }
  if (!/import \{[^}]*useCart/.test(next)) next = `import { useCart } from "${rel(file, "src/context/CartContext")}";\n` + next;
  save(file, next);
}

// 4. heart icon in the header opens the page and shows a number
const header = "src/components/Header.jsx";
code = read(header);
if (!code.includes('to="/wishlist"')) {
  let next = code.replace(
    /<button type="button" className="icon-btn" aria-label="Wishlist">\s*<HeartIcon \/>\s*<\/button>/,
    `<Link to="/wishlist" className="icon-btn" aria-label="Wishlist">
            <span style={{ position: "relative", display: "inline-flex" }}>
              <HeartIcon />
              {wishlist.length > 0 && (
                <span style={{ position: "absolute", top: -8, right: -10, minWidth: 18, height: 18, borderRadius: 999, background: "#d64550", color: "#fff", fontSize: 11, fontWeight: 700, lineHeight: "18px", textAlign: "center" }}>
                  {wishlist.length}
                </span>
              )}
            </span>
          </Link>`,
  );
  const changed = next !== code;
  next = next.replace(/const \[query, setQuery\] = useState\(""\);/, '$&\n  const { wishlist } = useCart();');
  if (changed && next.includes("const { wishlist }")) {
    if (!/import \{[^}]*useCart/.test(next)) next = `import { useCart } from "../context/CartContext";\n` + next;
    save(header, next);
  } else console.log("NOT CHANGED: " + header);
}

// 5. route
const file = walk("src").find((f) => /path\s*[=:]\s*["']\/?cart["']/.test(read(f)));
if (!file) console.log("NOT FOUND: routes file");
else {
  code = read(file);
  if (!/path\s*[=:]\s*["']\/?wishlist["']/.test(code)) {
    const next = code
      .replace(/<Route\s+path=["']\/?cart["']/, '<Route path="/wishlist" element={<Wishlist />} />\n      $&')
      .replace(/\{\s*path:\s*["']\/?cart["']/, '{ path: "/wishlist", element: <Wishlist /> },\n      $&');
    if (next === code) console.log("NOT CHANGED: " + file);
    else save(file, `import Wishlist from "${rel(file, "src/pages/Wishlist")}";\n` + next);
  }
}



