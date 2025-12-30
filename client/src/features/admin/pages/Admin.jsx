import React, { useState, useEffect } from "react";
import Profile from "../components/Profile/Profile";
import AddProduct from "../components/AddProduct/AddProduct";
import WishList from "../components/wishlist/WishList";
import Address from "../components/Address/Address";
import YourOrders from "../components/Your Orders/YourOrders";
import { getProfile } from "../../auth/authApi";
import { useNavigate } from "react-router-dom";
import "./admin.css";
import { logout } from '../../auth/authApi';

const Admin = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [user, setUser] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    const fetchUserData = async () => {
      try {
        const response = await getProfile();
        if (mounted) setUser(response.data);
      } catch (error) {
        console.error("Failed to fetch profile:", error);
      }
    };
    fetchUserData();
    return () => {
      mounted = false;
    };
  }, []);

  if (!user) {
    return (
      <div className="admin-loading">
        <div className="loader-card">
          <div className="loader-line short" />
          <div className="loader-line medium" />
          <div className="loader-line long" />
        </div>
      </div>
    );
  }

  const handleBecomeSeller = () => {
    
    // fixed logic: only navigate if the user is NOT a seller
    if (user.Role !== "seller") navigate("/becomeSeller");
  };
  const handleLogout = () => {
      try {
        logout();
        navigate("/");
      } catch (error) {
        console.log(error)
      }
    }
  return (
    <div className="admin-wrapper">
      {/* Top Banner */}
      <header className="admin-header">
        <div className="header-left">
          <button
            className="icon-btn collapse-btn"
            onClick={() => setSidebarCollapsed((s) => !s)}
            aria-label="Toggle sidebar"
          >
            {/* simple hamburger / chevron icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
          <div className="brand">
            <div className="brand-title">Account Dashboard</div>
            <div className="brand-sub">Welcome {user.Name}</div>
          </div>
        </div>

        <div className="header-right">
          <button className="become-seller" onClick={handleBecomeSeller}>
            {user.Role === "seller" ? "Seller Admin" : "Become a Seller"}
          </button>

          <div className="profile-pill">
            <div className="avatar">{(user.Name || "U").charAt(0)}</div>
            <div className="profile-info">
              <div className="profile-name">{user.Name ?? user.username}</div>
              <div className="profile-email">{user.Email}</div>
            </div>
          </div>
        </div>
      </header>

      <main className="admin-main">
        {/* Sidebar */}
        <aside className={`sidebar ${sidebarCollapsed ? "collapsed" : ""}`}>
          

          <nav className="menu">
            <button
              className={`menu-item ${activeTab === "profile" ? "active" : ""}`}
              onClick={() => setActiveTab("profile")}
            >
              <span className="menu-icon">👤</span>
              {!sidebarCollapsed && <span>Profile</span>}
            </button>

            <button
              className={`menu-item ${activeTab === "wishlist" ? "active" : ""}`}
              onClick={() => setActiveTab("wishlist")}
            >
              <span className="menu-icon">💝</span>
              {!sidebarCollapsed && <span>Wish List</span>}
            </button>



            <button
              className={`menu-item ${activeTab === "orders" ? "active" : ""}`}
              onClick={() => setActiveTab("orders")}
            >
              <span className="menu-icon">📦</span>
              {!sidebarCollapsed && <span>Your Orders</span>}
            </button>

            {user.Role === "seller" && (
              <button
                className={`menu-item ${activeTab === "addProduct" ? "active" : ""}`}
                onClick={() => setActiveTab("addProduct")}
              >
                <span className="menu-icon">➕</span>
                {!sidebarCollapsed && <span>Add Product</span>}
              </button>
            )}
          </nav>

          <div className="sidebar-footer">
            <button className="signout" onClick={handleLogout}>Sign out</button>
          </div>
        </aside>

        {/* Content */}
        <section className="content">
            

          <div className="content-panel">
            {activeTab === "profile" && <Profile user={user} />}
            {activeTab === "wishlist" && <WishList />}
            {activeTab === "address" && <Address />}
            {activeTab === "orders" && <YourOrders />}
            {activeTab === "addProduct" && user.Role === "seller" && <AddProduct />}
          </div>

          <footer className="admin-footer"> Manage your account settings here.</footer>
        </section>
      </main>
    </div>
  );
};

export default Admin;
