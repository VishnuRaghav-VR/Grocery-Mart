import "./Navbar.css";
import { NavLink, useNavigate } from "react-router-dom";
import { RiAccountCircleLine } from "react-icons/ri";
import { FaCartShopping } from "react-icons/fa6";
import { IoMdSearch } from "react-icons/io";
import DropDown_btn from "../Drop_Down_Buttons/DropDown_btn";
import Input from "../Input/Input";
import { memo, useState } from "react";

const Navbar = ({ onOpenCart }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const openSearchPage = () => {
    navigate("/search", { state: { initialQuery: searchQuery } });
  };

  return (
    <nav className="main-nav">
      <div className="main-nav__brand-row">
        <NavLink to={"/"}>
          <span className="logo">Subh-Mart</span>
        </NavLink>
        <div className="main-nav__mobile-actions">
          <NavLink to="/account" aria-label="Account">
            <RiAccountCircleLine size={25} />
          </NavLink>
          <button type="button" aria-label="Open cart" onClick={onOpenCart}>
            <FaCartShopping size={22} />
          </button>
        </div>
      </div>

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
          <NavLink to="/account" aria-label="Account">
            <RiAccountCircleLine size={30} />
          </NavLink>
          <button type="button" aria-label="Open cart" onClick={onOpenCart}>
            <FaCartShopping size={27} />
          </button>
        </div>
      </div>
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
    </nav>
  );
};

export default memo(Navbar);
