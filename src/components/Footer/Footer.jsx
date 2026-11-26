import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaHeadset,
  FaEnvelope,
  FaLocationDot,
} from "react-icons/fa6";
import "./Footer.css";

const currentYear = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__content">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <span>🌿</span> Subh-Mart
          </Link>
          <p>
            Fresh groceries, daily essentials and household products
            delivered quickly to your doorstep.
          </p>

          <div className="footer__social">
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
          </div>
        </div>

        <div className="footer__column">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/offers">Offers</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer__column">
          <h3>Customer Service</h3>
          <Link to="/help">Help Center</Link>
          <Link to="/track-order">Track Order</Link>
          <Link to="/delivery">Delivery Information</Link>
          <Link to="/returns">Returns & Refunds</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </div>

        <div className="footer__column footer__contact">
          <h3>Contact Us</h3>
          <p><FaHeadset /> <span>+91 98765 43210</span></p>
          <p><FaEnvelope /> <span>support@subhmart.com</span></p>
          <p><FaLocationDot /> <span>New Delhi, India</span></p>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {currentYear} Subh-Mart. All rights reserved.</p>
        <p>Freshness Delivered Daily 🌿</p>
      </div>
    </footer>
  );
};

export default Footer;