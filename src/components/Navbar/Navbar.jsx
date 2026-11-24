import React from "react";
import "./Navbar.css";
import { NavLink } from "react-router-dom";
import { RiAccountCircleLine } from "react-icons/ri";
import { BsCart3 } from "react-icons/bs";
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

          <span className="navlinks-span">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/offers">Offers</NavLink>
            <NavLink to="/about">About Us</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </span>
          <span className="nav-inp-set">
            <IoMdSearch className="inp-icon" size={25} />
            <input
              className="nav-inp"
              type="text"
              placeholder="Search Product"
            />
          </span>

          <span className="span-2-btn">
            <RiAccountCircleLine size={30} />
            <BsCart3 size={26} />
          </span>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
