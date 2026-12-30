// Run from your project folder:  node add-cart-page.cjs
const fs = require("fs");
const path = require("path");

const PAGE = "import { Link } from \"react-router-dom\";\nimport { useCart } from \"../context/CartContext\";\n\nexport default function Cart() {\n  const { cart, changeQty, removeFromCart } = useCart();\n  const total = cart.reduce((sum, x) => sum + x.price * x.qty, 0);\n\n  return (\n    <main className=\"cart-page\">\n      <style>{css}</style>\n      <h1>Your cart</h1>\n\n      {cart.length === 0 ? (\n        <p>Your cart is empty. <Link to=\"/\">Continue shopping</Link></p>\n      ) : (\n        <>\n          {cart.map((x) => (\n            <div className=\"cart-row\" key={x.name}>\n              <img src={x.image} alt={x.name} />\n              <div className=\"cart-name\">\n                <strong>{x.name}</strong>\n                <span>${x.price.toFixed(2)}</span>\n              </div>\n              <button type=\"button\" aria-label=\"Decrease quantity\" onClick={() => changeQty(x.name, x.qty - 1)}>\u2212</button>\n              <span>{x.qty}</span>\n              <button type=\"button\" aria-label=\"Increase quantity\" onClick={() => changeQty(x.name, x.qty + 1)}>+</button>\n              <strong className=\"cart-sum\">${(x.price * x.qty).toFixed(2)}</strong>\n              <button type=\"button\" aria-label={`Remove ${x.name}`} onClick={() => removeFromCart(x.name)}>\u00d7</button>\n            </div>\n          ))}\n          <h2 className=\"cart-total\">Total: ${total.toFixed(2)}</h2>\n        </>\n      )}\n    </main>\n  );\n}\n\nconst css = `\n.cart-page { max-width:900px; margin:0 auto; padding:48px 20px; min-height:60vh; font-family:\"Poppins\",sans-serif; color:#26332c; }\n.cart-row { display:flex; flex-wrap:wrap; align-items:center; gap:16px; padding:16px 0; border-bottom:1px solid #e8dfcc; }\n.cart-row img { width:90px; height:90px; object-fit:contain; background:#f5f1e6; border-radius:16px; }\n.cart-name { flex:1; min-width:140px; display:flex; flex-direction:column; }\n.cart-row button { width:34px; height:34px; border-radius:50%; border:1px solid #ddd3bf; background:#f5f1e6; font-size:18px; cursor:pointer; }\n.cart-sum { min-width:90px; text-align:right; }\n.cart-total { text-align:right; }\n`;\n";

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : /\.(jsx|js)$/.test(e.name) ? [path.join(dir, e.name)] : [],
  );

function save(file, code) {
  if (fs.existsSync(file)) fs.copyFileSync(file, file + ".bak");
  fs.writeFileSync(file, code);
  console.log("FIXED: " + file);
}

// 1. cart page
if (!fs.existsSync("src/pages/Cart.jsx")) save("src/pages/Cart.jsx", PAGE);

// 2. add remove and change quantity to the cart
const ctx = "src/context/CartContext.jsx";
let code = fs.readFileSync(ctx, "utf8");
if (!code.includes("removeFromCart")) {
  const next = code
    .replace(/const count = cart\.reduce/, `const removeFromCart = (name) => setCart((list) => list.filter((x) => x.name !== name));
  const changeQty = (name, qty) =>
    setCart((list) => list.map((x) => (x.name === name ? { ...x, qty: Math.max(1, qty) } : x)));

  const count = cart.reduce`)
    .replace("value={{ cart, count, addToCart }}", "value={{ cart, count, addToCart, removeFromCart, changeQty }}");
  if (next.includes("removeFromCart,")) save(ctx, next);
  else console.log("NOT CHANGED: " + ctx);
}

// 3. make the basket icon open the cart page
const header = "src/components/Header.jsx";
code = fs.readFileSync(header, "utf8");
if (!code.includes('to="/cart"')) {
  const next = code.replace(
    /<button type="button" className="icon-btn" aria-label="Cart">([\s\S]*?)<\/button>/,
    '<Link to="/cart" className="icon-btn" aria-label="Cart">$1</Link>',
  );
  if (next !== code) save(header, next);
  else console.log("NOT CHANGED: " + header);
}

// 4. add the /cart route next to the /product route
const file = walk("src").find((f) => /path\s*[=:]\s*["']\/?product["']/.test(fs.readFileSync(f, "utf8")));
if (!file) console.log("NOT FOUND: routes file");
else {
  code = fs.readFileSync(file, "utf8");
  if (!/path\s*[=:]\s*["']\/?cart["']/.test(code)) {
    const next = code
      .replace(/<Route\s+path=["']\/?product["']/, '<Route path="/cart" element={<Cart />} />\n      $&')
      .replace(/\{\s*path:\s*["']\/?product["']/, '{ path: "/cart", element: <Cart /> },\n      $&');
    if (next === code) console.log("NOT CHANGED: " + file);
    else {
      let from = path.relative(path.dirname(file), "src/pages/Cart").replace(/\\/g, "/");
      if (!from.startsWith(".")) from = "./" + from;
      save(file, `import Cart from "${from}";\n` + next);
    }
  }
}




