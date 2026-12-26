import { Link } from "react-router-dom";
import { FaHeadset, FaEnvelope, FaLocationDot } from "react-icons/fa6";
import "./Footer.css";

const currentYear = new Date().getFullYear();

// onOpenCart prop comes from App.jsx; App passes openCart().
const Footer = ({ onOpenCart }) => {
  return (
    <footer className="footer">
      <div className="footer__content">
        {/* Store identity and short introduction */}
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <span>🌿</span> Subh-Mart
          </Link>
          <p>
            Fresh groceries, daily essentials and household products
            delivered quickly to your doorstep.
          </p>

        </div>

        {/* Main shopping and account links */}
        <div className="footer__column">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/categories">Shop by Category</Link>
          <Link to="/search">Search Products</Link>
          <button type="button" className="footer__cart-button" onClick={onOpenCart}>
            View Cart
          </button>
          <Link to="/offers">Offers</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/account">My Account</Link>
          <Link to="/login">Login / Register</Link>
          <Link to="/about">About Us</Link>
        </div>

        {/* Help, delivery, returns, and policy links */}
        <div className="footer__column">
          <h3>Customer Service</h3>
          <Link to="/help">Help Center</Link>
          <Link to="/orders">Track Order / My Orders</Link>
          <Link to="/help#delivery-info">Delivery Information</Link>
          <Link to="/help#returns">Returns &amp; Refunds</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms &amp; Conditions</Link>
        </div>

        {/* Customer contact details */}
        <div className="footer__column footer__contact">
          <h3>Contact Us</h3>
          <p><FaHeadset /> <a href="tel:+919876543210">+91 98765 43210</a></p>
          <p><FaEnvelope /> <a href="mailto:support@subhmart.com">support@subhmart.com</a></p>
          <p><FaLocationDot /> <span>New Delhi, India</span></p>
        </div>
      </div>

      {/* Copyright and footer tagline */}
      <div className="footer__bottom">
        <p>© {currentYear} Subh-Mart. All rights reserved.</p>
        <p>Freshness Delivered Daily 🌿</p>
      </div>
    </footer>
  );
};

export default Footer;