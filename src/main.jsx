import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { CartProvider } from "./context/CartContext";
import AuthGate from "./pages/Login.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <CartProvider>
        <AuthGate>
          <App />
        </AuthGate>
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
)


