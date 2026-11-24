import React from "react";
import "./Navbar.css";
import { NavLink } from "react-router-dom";
import { RiAccountCircleLine } from "react-icons/ri";
import { FaCartShopping } from "react-icons/fa6";
import { IoMdSearch } from "react-icons/io";
import DropDown_btn from "../Buttons/DropDown_btn";

const Navbar = () => {
  return (
    <>
      <nav className="main-nav">
        <NavLink to={"/"}>
          <span className="logo">Suraj-Mart</span>
        </NavLink>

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
            <input
              className="nav-inp"
              type="text"
              placeholder="Search Product"
            />
          </div>

          <div className="span-2-btn">
            <button>
              <RiAccountCircleLine size={30} />
            </button>
            <button>
              <FaCartShopping  size={27}/>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
