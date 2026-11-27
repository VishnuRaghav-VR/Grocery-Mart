import "./Navbar.css";
import { NavLink } from "react-router-dom";
import { RiAccountCircleLine } from "react-icons/ri";
import { FaCartShopping } from "react-icons/fa6";
import { IoMdSearch } from "react-icons/io";
import DropDown_btn from "../Drop_Down_Buttons/DropDown_btn";
import Input from "../Input/Input";
import { memo, useEffect, useState } from "react";

const Navbar = () => {
  const [issidebar, setissidebar] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setissidebar(true);
      } else {
        setissidebar(false);
      }
    };

    handleResize(); // Call initially to set the correct state
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <nav className="main-nav">
        <NavLink to={"/"}>
          <span className="logo">Subh-Mart</span>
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


        {issidebar && (
          <div className="sidebar">
            <RiAccountCircleLine size={30} />
          </div>
        )}
      </nav>
    </>
  );
};

export default memo(Navbar);
