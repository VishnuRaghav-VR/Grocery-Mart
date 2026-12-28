import "./Navbar.css";
import { NavLink, useNavigate } from "react-router-dom";
import { RiAccountCircleLine } from "react-icons/ri";
import { FaCartShopping } from "react-icons/fa6";
import { IoMdSearch } from "react-icons/io";
import { FiHeart, FiMoon, FiPackage, FiSun } from "react-icons/fi";
import DropDown_btn from "../Drop_Down_Buttons/DropDown_btn";
import Input from "../Input/Input";
import { memo, useState } from "react";

// onOpenCart prop comes from App.jsx; App passes openCart().
const Navbar = ({ onOpenCart, theme, onToggleTheme }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const ThemeIcon = theme === "dark" ? FiSun : FiMoon;
  const themeAction = theme === "dark" ? "light" : "dark";

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const openSearchPage = () => {
    navigate("/search", { state: { initialQuery: searchQuery } });
  };

  return (
    <nav className="main-nav" aria-label="Main navigation">
      {/* Brand and compact account/cart actions */}
      <div className="main-nav__brand-row">
        <NavLink to={"/"}>
          <span className="logo">Subh-Mart</span>
        </NavLink>
        <div className="main-nav__mobile-actions">
          <button
            type="button"
            className="theme-toggle"
            aria-label={`Switch to ${themeAction} mode`}
            aria-pressed={theme === "dark"}
            onClick={onToggleTheme}
          >
            <ThemeIcon size={20} aria-hidden="true" />
          </button>
          <NavLink to="/account" aria-label="Account">
            <RiAccountCircleLine size={25} />
          </NavLink>
          <button type="button" aria-label="Open cart" onClick={onOpenCart}>
            <FaCartShopping size={22} />
          </button>
        </div>
      </div>

      {/* Primary navigation, desktop search, and customer shortcuts */}
      <div className="link-menu">
        <DropDown_btn />

        <div className="navlinks-div">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/offers">Offers</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>

        <div className="nav-inp-set">
          <IoMdSearch className="inp-icon" size={25} />
          <Input
            className="nav-inp"
            type="search"
            placeholder="Search products"
            width="100%"
            height="42px"
            aria-label="Search products"
            value={searchQuery}
            onChange={handleSearchChange}
            onFocus={openSearchPage}
          />
        </div>

        <div className="span-2-btn">
          <button
            type="button"
            className="theme-toggle"
            aria-label={`Switch to ${themeAction} mode`}
            aria-pressed={theme === "dark"}
            onClick={onToggleTheme}
          >
            <ThemeIcon size={19} aria-hidden="true" />
          </button>
          <NavLink to="/wishlist" aria-label="Wishlist">
            <FiHeart size={25} />
          </NavLink>
          <NavLink to="/orders" aria-label="My Orders">
            <FiPackage size={25} />
          </NavLink>
          <NavLink to="/account" aria-label="Account">
            <RiAccountCircleLine size={30} />
          </NavLink>
          <button type="button" aria-label="Open cart" onClick={onOpenCart}>
            <FaCartShopping size={27} />
          </button>
        </div>
      </div>

      {/* Search and quick links shown on smaller screens */}
      <div className="nav-inp-set mobile-nav__search">
        <IoMdSearch className="inp-icon" size={22} />
        <Input
          className="nav-inp"
          type="search"
          placeholder="Search products"
          width="100%"
          height="42px"
          aria-label="Search products"
          value={searchQuery}
          onChange={handleSearchChange}
          onFocus={openSearchPage}
        />
      </div>
      <div className="main-nav__mobile-links" aria-label="Quick links">
        <DropDown_btn compact />
        <NavLink to="/offers">Offers</NavLink>
        <NavLink to="/orders">My Orders</NavLink>
        <NavLink to="/wishlist">Wishlist</NavLink>
      </div>
    </nav>
  );
};

export default memo(Navbar);
