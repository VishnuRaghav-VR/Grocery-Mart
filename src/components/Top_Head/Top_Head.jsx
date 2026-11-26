import "./Top_Head.css";
import { FaMobileAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const Top_Head = () => {
  return (
    <section className="head-section">
      <div className="head-section-content">
        <p>🚚 Free Delivery on Orders Over $50</p>
        <span className="head-section-links">
          <Link to="/Help">Help</Link>
          <p>|</p>
          <Link to="/TrackOrder">Track Order</Link>
          <Link
            to="/Download"
            style={{
              textDecoration: "none",
              marginLeft: "20px",
            }}
          >
            <FaMobileAlt /> Download App
          </Link>
        </span>
      </div>
    </section>
  );
};

export default Top_Head;
