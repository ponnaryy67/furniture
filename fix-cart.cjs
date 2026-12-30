// Run from your project folder:  node fix-cart.cjs
const fs = require("fs");
const path = require("path");

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : /\.(jsx|js)$/.test(e.name) ? [path.join(dir, e.name)] : [],
  );

function patch(label, marker, hook, steps) {
  const files = walk("src").filter((f) => fs.readFileSync(f, "utf8").includes(marker));
  if (!files.length) console.log(`NOT FOUND: ${label}`);
  files.forEach((file) => fixFile(file, hook, steps));
}

function fixFile(file, hook, steps) {
  const old = fs.readFileSync(file, "utf8");
  if (old.includes("context/CartContext")) return console.log(`SKIPPED (already has the cart import): ${file}`);
  let code = old;
  for (const [find, replace] of steps) {
    if (!find.test(code)) return console.log(`NOT CHANGED, code looks different: ${file}`);
    code = code.replace(find, replace);
  }
  let from = path.relative(path.dirname(file), "src/context/CartContext").replace(/\\/g, "/");
  if (!from.startsWith(".")) from = "./" + from;
  fs.writeFileSync(file + ".bak", old);
  fs.writeFileSync(file, `import { ${hook} } from "${from}";\n` + code);
  console.log(`FIXED: ${file}`);
}

patch("Home page", "function ProductRow", "useCart", [
  [
    /const addToCart = \(id\) => \{\s*setAdded\(id\);[\s\S]*?1500\);\s*\};/,
    `const { addToCart } = useCart();

  const handleAdd = (p) => {
    addToCart(p);
    setAdded(p.id);
    setTimeout(() => setAdded((cur) => (cur === p.id ? null : cur)), 1500);
  };`,
  ],
  [/onClick=\{\(\) => addToCart\(p\.id\)\}/, "onClick={() => handleAdd(p)}"],
]);

patch("Header", 'className="site-header"', "CartBadge", [
  [
    /(aria-label="Cart">\s*)<CartIcon \/>/,
    `$1<span style={{ position: "relative", display: "inline-flex" }}>
              <CartIcon />
              <CartBadge />
            </span>`,
  ],
]);

patch("Product page", "function ProductDetail", "useCart", [
  [
    /const \[message, setMessage\] = useState\(""\);/,
    `const [message, setMessage] = useState("");
  const { addToCart } = useCart();`,
  ],
  [
    /onClick=\{\(\) => setMessage\(`Added \$\{qty\} to cart\.`\)\}/,
    "onClick={() => { addToCart(p, qty); setMessage(`Added ${qty} to cart.`); }}",
  ],
  [
    /onClick=\{\(\) => setMessage\("Ordering is coming soon\."\)\}/,
    `onClick={() => { addToCart(p, qty); setMessage("Ordering is coming soon."); }}`,
  ],
]);


