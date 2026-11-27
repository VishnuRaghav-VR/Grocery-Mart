import "./Navbar.css";
import { NavLink } from "react-router-dom";
import { RiAccountCircleLine } from "react-icons/ri";
import { FaCartShopping } from "react-icons/fa6";
import { IoMdSearch } from "react-icons/io";
import DropDown_btn from "../Drop_Down_Buttons/DropDown_btn";
import Input from "../Input/Input";
import { memo } from "react";

const Navbar = () => {
  return (
    <nav className="main-nav">
      <div className="main-nav__brand-row">
        <NavLink to={"/"}>
          <span className="logo">Subh-Mart</span>
        </NavLink>
        <div className="main-nav__mobile-actions">
          <button type="button" aria-label="Account">
            <RiAccountCircleLine size={25} />
          </button>
          <NavLink to="/cart" aria-label="Cart">
            <FaCartShopping size={22} />
          </NavLink>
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
            type="text"
            placeholder="Search Product"
            width="100%"
            height="42px"
            aria-label="Search products"
          />
        </div>

        <div className="span-2-btn">
          <button>
            <RiAccountCircleLine size={30} />
          </button>
          <button>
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
        />
      </div>
    </nav>
  );
};

export default memo(Navbar);
