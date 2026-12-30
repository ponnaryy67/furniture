
import { useState } from "react";

const css = `
.admin {
  display: flex;
  min-height: 100vh;
  background: #f8f7f3;
  color: #263b32;
  font-family: Arial, sans-serif;
}
.admin * { box-sizing: border-box; }

.admin-sidebar {
  width: 250px;
  background: #263f34;
  color: white;
  padding: 28px 18px;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}
.admin-brand {
  font-family: Georgia, serif;
  font-size: 27px;
  font-weight: bold;
  padding: 0 12px 35px;
}
.admin-brand span { color: #c6b18c; }
.admin-label {
  color: #aebdb3;
  font-size: 11px;
  letter-spacing: 2px;
  padding: 0 12px;
  margin-bottom: 13px;
}
.admin-nav {
  display: grid;
  gap: 7px;
}
.admin-nav button {
  border: 0;
  background: transparent;
  color: #dce5df;
  padding: 13px 14px;
  text-align: left;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
}
.admin-nav button:hover,
.admin-nav button.active {
  background: #496454;
  color: white;
}
.admin-logout {
  margin-top: auto;
  padding: 13px;
  border: 1px solid #718477;
  border-radius: 8px;
  background: transparent;
  color: white;
  cursor: pointer;
}
.admin-main {
  flex: 1;
  min-width: 0;
  padding: 30px 35px;
}
.admin-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 30px;
}
.admin-top h1 {
  font: bold 30px Georgia, serif;
  margin: 0 0 7px;
}
.admin-top p {
  color: #7d877f;
  margin: 0;
  font-size: 14px;
}
.admin-profile {
  background: white;
  border: 1px solid #e9e5dc;
  border-radius: 12px;
  padding: 11px 16px;
  font-size: 13px;
}
.admin-profile strong {
  display: block;
  margin-bottom: 4px;
}
.admin-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  margin-bottom: 28px;
}
.admin-card {
  background: white;
  padding: 23px;
  border: 1px solid #eeeae2;
  border-radius: 13px;
}
.admin-card small {
  color: #7d877f;
  font-size: 13px;
}
.admin-card h2 {
  font-size: 27px;
  margin: 15px 0 7px;
}
.admin-card span {
  color: #527c60;
  font-size: 12px;
}
.admin-section {
  background: white;
  border: 1px solid #eeeae2;
  border-radius: 13px;
  padding: 24px;
  margin-bottom: 24px;
  overflow-x: auto;
}
.admin-section h2 {
  font: bold 21px Georgia, serif;
  margin: 0 0 20px;
}
.admin-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 550px;
}
.admin-table th,
.admin-table td {
  padding: 15px 12px;
  text-align: left;
  border-bottom: 1px solid #eeeae2;
  font-size: 13px;
}
.admin-table th {
  color: #7d877f;
  font-weight: 600;
}
.admin-status {
  background: #e8f2e9;
  color: #47724d;
  padding: 6px 10px;
  border-radius: 20px;
  font-size: 11px;
}
.admin-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.admin-actions button {
  padding: 13px 18px;
  background: #365746;
  color: white;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
}
.admin-actions button:hover {
  background: #263f34;
}
.admin-mobile-title { display: none; }

@media(max-width: 1000px) {
  .admin-stats { grid-template-columns: repeat(2, 1fr); }
}
@media(max-width: 700px) {
  .admin { display: block; }
  .admin-sidebar {
    width: 100%;
    padding: 16px;
  }
  .admin-brand { padding: 5px 8px 18px; }
  .admin-label { display: none; }
  .admin-nav {
    display: flex;
    overflow-x: auto;
    padding-bottom: 8px;
  }
  .admin-nav button {
    white-space: nowrap;
    padding: 10px 13px;
  }
  .admin-logout {
    margin-top: 10px;
    width: 100%;
  }
  .admin-main { padding: 22px 15px; }
  .admin-top h1 { font-size: 25px; }
  .admin-profile { display: none; }
  .admin-stats { gap: 10px; }
  .admin-card { padding: 16px; }
  .admin-card h2 { font-size: 22px; }
}
`;

const orders = [
  { id: "#FH001", customer: "Sokha", product: "Modern Sofa", total: "$599", status: "Completed" },
  { id: "#FH002", customer: "Dara", product: "Dining Table", total: "$450", status: "Pending" },
  { id: "#FH003", customer: "Mina", product: "Office Chair", total: "$180", status: "Completed" },
  { id: "#FH004", customer: "Vanna", product: "Bedroom Set", total: "$890", status: "Pending" },
];

export default function AdminDashboard() {
  const [active, setActive] = useState("Overview");

  const menu = [
    "Overview",
    "Products",
    "Categories",
    "Orders",
    "Customers",
    "Reviews",
    "Settings",
  ];

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.setItem("loggedOut", "1");
    window.dispatchEvent(new Event("auth-changed"));
    window.location.href = "/";
  }

  return (
    <div className="admin">
      <style>{css}</style>

      <aside className="admin-sidebar">
        <div className="admin-brand">
          Furni<span>Home.</span>
        </div>

        <div className="admin-label">ADMIN MENU</div>

        <nav className="admin-nav">
          {menu.map((item) => (
            <button
              key={item}
              className={active === item ? "active" : ""}
              onClick={() => setActive(item)}
            >
              {item === "Overview" && "▦ "}
              {item === "Products" && "▣ "}
              {item === "Categories" && "▤ "}
              {item === "Orders" && "▧ "}
              {item === "Customers" && "♙ "}
              {item === "Reviews" && "☆ "}
              {item === "Settings" && "⚙ "}
              {item}
            </button>
          ))}
        </nav>

        <button className="admin-logout" onClick={logout}>
          ↪ Logout
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-top">
          <div>
            <h1>{active}</h1>
            <p>Welcome to your FurniHome administration panel.</p>
          </div>

          <div className="admin-profile">
            <strong>Administrator</strong>
            <span>Admin Account</span>
          </div>
        </header>

        {active === "Overview" ? (
          <>
            <section className="admin-stats">
              <div className="admin-card">
                <small>Total Revenue</small>
                <h2>$12,450</h2>
                <span>Demo statistics</span>
              </div>
              <div className="admin-card">
                <small>Total Orders</small>
                <h2>248</h2>
                <span>Demo statistics</span>
              </div>
              <div className="admin-card">
                <small>Total Products</small>
                <h2>86</h2>
                <span>Demo statistics</span>
              </div>
              <div className="admin-card">
                <small>Total Customers</small>
                <h2>164</h2>
                <span>Demo statistics</span>
              </div>
            </section>

            <section className="admin-section">
              <h2>Recent Orders</h2>

              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Product</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td>{order.id}</td>
                      <td>{order.customer}</td>
                      <td>{order.product}</td>
                      <td>{order.total}</td>
                      <td>
                        <span className="admin-status">
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section className="admin-section">
              <h2>Quick Actions</h2>
              <div className="admin-actions">
                <button onClick={() => setActive("Products")}>
                  + Manage Products
                </button>
                <button onClick={() => setActive("Orders")}>
                  View Orders
                </button>
                <button onClick={() => setActive("Customers")}>
                  View Customers
                </button>
              </div>
            </section>
          </>
        ) : (
          <section className="admin-section">
            <h2>{active} Management</h2>
            <p>
              This is the {active.toLowerCase()} section.
              Connect this page to your Laravel API to manage real data.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}




