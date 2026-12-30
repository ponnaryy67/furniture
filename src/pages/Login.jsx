
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import IMAGE from "../images/furniture-login.jpg";

const API =
  (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000") + "/api";

const css = `
.auth { position: fixed; inset: 0; z-index: 1000; display: grid;
  grid-template-columns: 1fr 1fr; background: #F3ECE0; text-align: left;
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }
.auth * { box-sizing: border-box; }
.auth-side { display: flex; overflow-y: auto; padding: 40px 24px; }
.auth form { width: 100%; max-width: 400px; margin: auto; display: grid; gap: 18px; }
.auth h1 { margin: 0; font: 700 44px/1.15 Georgia, serif; color: #26433a; }
.auth p { margin: 0; line-height: 1.5; color: #6b625a; }
.auth label { display: grid; gap: 8px; font-size: 14px; font-weight: 600; color: #2b2622; }
.auth input { width: 100%; padding: 14px 16px; font: inherit; font-size: 15px;
  font-weight: 400; border: 1px solid #d3c7b8; border-radius: 10px;
  background: #fffdf9; color: #2b2622; }
.auth input:focus { outline: 2px solid #34574a; border-color: transparent; }
.auth button { cursor: pointer; font: inherit; font-size: 15px; }
.auth button:focus-visible { outline: 2px solid #34574a; outline-offset: 2px; }
.auth .password { position: relative; display: block; }
.auth .password input { padding-right: 72px; }
.auth .toggle { position: absolute; right: 8px; top: 50%; transform: translateY(-50%);
  padding: 6px 8px; border: 0; background: none; color: #34574a; font-size: 13px; }
.auth .main { margin-top: 4px; padding: 15px; border: 0; border-radius: 10px;
  background: #26433a; color: #fff; font-weight: 600; }
.auth .main:hover { background: #34574a; }
.auth .main:disabled { opacity: 0.6; cursor: wait; }
.auth .switch { padding: 4px; border: 0; background: none; color: #34574a;
  text-decoration: underline; text-underline-offset: 4px; }
.auth .error, .auth .success { padding: 12px 16px; border-radius: 10px;
  border: 1px solid; font-size: 14px; }
.auth .error { background: #fbe9e7; border-color: #e3a59d; color: #95261c; }
.auth .success { background: #e3f4e6; border-color: #8fca9b; color: #1e6b32; }
.auth-photo { width: 100%; height: 100%; min-height: 0; object-fit: cover;
  object-position: center 65%; }
@media (max-width: 800px) {
  .auth { grid-template-columns: 1fr; }
  .auth-photo { display: none; }
  .auth h1 { font-size: 34px; }
}
`;

export default function AuthGate({ children }) {
  const navigate = useNavigate();

  const [unlocked, setUnlocked] = useState(false);
  const [mode, setMode] = useState("login");

  const [form, setForm] = useState({
    full_name: "",
    email: "ponnary.wu@gmail.com",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [loggedOut, setLoggedOut] = useState(
    () => sessionStorage.getItem("loggedOut") === "1"
  );

  useEffect(() => {
    const onAuthChanged = () => {
      if (!localStorage.getItem("token")) {
        setUnlocked(false);
      }
    };

    window.addEventListener("auth-changed", onAuthChanged);

    return () => {
      window.removeEventListener("auth-changed", onAuthChanged);
    };
  }, []);

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  async function submit(e) {
    e.preventDefault();

    if (loading) return;

    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${API}/${mode}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.message || `Request failed (${res.status})`);
        return;
      }

      if (!data.token) {
        setError("No token returned from server");
        return;
      }

      if (!data.user || !data.user.role) {
        setError("User role not found from server");
        return;
      }

      // Save token and user
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      sessionStorage.removeItem("loggedOut");
      setLoggedOut(false);

      window.dispatchEvent(new Event("auth-changed"));

      // Redirect according to role
      if (data.user.role === "admin") {
        setUnlocked(true);
        navigate("/admin", { replace: true });
      } else if (data.user.role === "customer") {
        setUnlocked(true);
        navigate("/home", { replace: true });
      } else {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setError("Unknown user role");
      }

    } catch (err) {
      console.error("Login error:", err);
      setError("Cannot connect to the server");
    } finally {
      setLoading(false);
    }
  }

  if (unlocked) return children;

  const isLogin = mode === "login";

  return (
    <div className="auth">
      <style>{css}</style>

      <div className="auth-side">
        <form onSubmit={submit}>
          {loggedOut && (
            <div className="success" role="status">
              ✓ You have logged out successfully.
            </div>
          )}

          <h1>
            {isLogin ? "Welcome back" : "Create your account"}
          </h1>

          <p>
            {isLogin
              ? "Log in to continue shopping."
              : "Sign up to start shopping."}
          </p>

          {!isLogin && (
            <label>
              Full name
              <input
                name="full_name"
                autoComplete="name"
                value={form.full_name}
                onChange={change}
                required
              />
            </label>
          )}

          <label>
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="ponnary.wu@gmail.com"
              value={form.email}
              onChange={change}
              required
            />
          </label>

          <label>
            Password
            <span className="password">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                minLength={8}
                placeholder="At least 8 characters"
                autoComplete={
                  isLogin ? "current-password" : "new-password"
                }
                value={form.password}
                onChange={change}
                required
              />

              <button
                type="button"
                className="toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </span>
          </label>

          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}

          <button className="main" disabled={loading}>
            {loading
              ? "Please wait..."
              : isLogin
              ? "Log in"
              : "Sign up"}
          </button>

          <button
            type="button"
            className="switch"
            onClick={() => {
              setMode(isLogin ? "register" : "login");
              setError("");
            }}
          >
            {isLogin
              ? "No account? Sign up"
              : "Already have an account? Log in"}
          </button>
        </form>
      </div>

      <img
        className="auth-photo"
        src={IMAGE}
        alt="Sofa in a living room"
      />
    </div>
  );
}


