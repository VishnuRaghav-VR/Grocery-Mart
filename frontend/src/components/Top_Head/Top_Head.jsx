import "./Top_Head.css";
import { Link } from "react-router-dom";

const Top_Head = () => {
  return (
    <section className="head-section">
      <div className="head-section-content">
        <p>🚚 Free Delivery on Orders Over $50</p>
        <span className="head-section-links">
          <Link to="/categories">Shop Categories</Link>
          <Link to="/help">Help</Link>
          <Link to="/orders">Track Order</Link>
        </span>
      </div>
    </section>
  );
};

export default Top_Head;
