
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home";
import Living from "../pages/Living";
import Bed from "../pages/Bed";
import Dining from "../pages/Dining";
import Office from "../pages/OfficePage";
import Kitchen from "../pages/Kitchen";
import Decorative from "../pages/Decorative";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Cart from "../pages/Cart";
import ProductDetail from "../pages/ProductDetail";
import SearchResults from "../pages/SearchResults";
import Wishlist from "../pages/Wishlist";
import AdminDashboard from "../pages/AdminDashboard";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />

      {/* Admin */}
      <Route path="/admin" element={<AdminDashboard />} />

      {/* Customer */}
      <Route path="/home" element={<Home />} />
      <Route path="/living" element={<Living />} />
      <Route path="/bedroom" element={<Bed />} />
      <Route path="/dining" element={<Dining />} />
      <Route path="/office" element={<Office />} />
      <Route path="/kitchen" element={<Kitchen />} />
      <Route path="/decor" element={<Decorative />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/product" element={<ProductDetail />} />
      <Route path="/search" element={<SearchResults />} />
      <Route path="/wishlist" element={<Wishlist />} />

      {/* Unknown page */}
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}


