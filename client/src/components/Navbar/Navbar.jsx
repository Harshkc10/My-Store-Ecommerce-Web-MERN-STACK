import React, { useEffect, useRef, useState } from "react";
import { FaShoppingCart, FaUser, FaSearch, FaBars } from "react-icons/fa";
import "./navbar.css";
import axios from "axios";
import { isAuthenticated } from "../../features/auth/authApi";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [isHoveringSearchArea, setIsHoveringSearchArea] = useState(false);
  const [hidden, setHidden] = useState(false); // 👈 for scroll hide
  const inputRef = useRef(null);
  const hideTimerRef = useRef(null);
  const lastScrollY = useRef(0);

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    if (!keyword.trim()) return;
    try {
      const res = await axios.get(
        `http://localhost:5000/api/product/search?q=${keyword}`
      );
      console.log("Search results:", res.data.products);
      navigate("/search_page", { state: { results: res.data.products } });
    } catch (err) {
      console.error("Search failed:", err);
    }
  };

  const handleUserClick = () => {
    if (isAuthenticated()) navigate("/account");
    else navigate("/login");
  };

  const handleCartClick = () => {
    const token = localStorage.getItem("token");
    console.log("Token in localStorage:", token);
    if (isAuthenticated()) navigate("/cart");
    else navigate("/login");
  };

  // Focus input when search opens
  useEffect(() => {
    if (searchOpen) window.requestAnimationFrame(() => inputRef.current?.focus());
  }, [searchOpen]);

  // Hide navbar on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const diff = currentY - lastScrollY.current;

      if (Math.abs(diff) > 5) {
        if (diff > 0 && currentY > 30) setHidden(true); // scrolling down
        else setHidden(false); // scrolling up
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // fade out search after 3s idle
  const clearHideTimer = () => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
  };
  const scheduleHideIfIdle = () => {
    clearHideTimer();
    hideTimerRef.current = setTimeout(() => {
      if (!isHoveringSearchArea && keyword.trim() === "") setSearchOpen(false);
    }, 3000);
  };
  useEffect(() => {
    if (searchOpen) {
      if (isHoveringSearchArea || keyword.trim() !== "") clearHideTimer();
      else scheduleHideIfIdle();
    } else clearHideTimer();
    return clearHideTimer;
  }, [searchOpen, isHoveringSearchArea, keyword]);

  return (
    <nav className={`navbar ${hidden ? "navbar--hidden" : ""}`}>
      <div className="navbar__inner">
        <div
          className="navbar_logo"
          onClick={() => (window.location.href = "/")}
        >
          TECHNO STORE
        </div>

        <div className="navbar_right">
          {/* Search */}
          <div
            className={`search_container ${searchOpen ? "open" : ""}`}
            onMouseEnter={() => setIsHoveringSearchArea(true)}
            onMouseLeave={() => setIsHoveringSearchArea(false)}
          >
            <button
              type="button"
              className="icon_btn search_icon"
              onClick={() => {
                if (!searchOpen) setSearchOpen(true);
                else inputRef.current?.focus();
              }}
            >
              <FaSearch size={18} />
            </button>

            <form className="search_form" onSubmit={handleSearchSubmit}>
              <input
                ref={inputRef}
                type="text"
                placeholder="Search products..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => scheduleHideIfIdle()}
              />
              <button className="search_submit" type="submit">
                Search
              </button>
            </form>
          </div>

          {/* Cart */}
          <button className="icon_btn" onClick={handleCartClick}>
            <FaShoppingCart size={18} />
          </button>

          {/* Login */}
          <button className="icon_btn" onClick={handleUserClick}>
            <FaUser size={18} />
          </button>

          {/* Mobile menu (optional) */}
          <button className="icon_btn mobile_menu">
            <FaBars size={18} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
