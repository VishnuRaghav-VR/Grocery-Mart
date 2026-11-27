import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiPackage } from "react-icons/fi";
import "./Not_Found.css";

const Not_Found = () => (
  <section className="not-found-page">
    <div className="not-found-illustration" aria-hidden="true">
      <span className="not-found-illustration__number">4</span>
      <span className="not-found-illustration__basket">
        <FiPackage />
      </span>
      <span className="not-found-illustration__number">4</span>
      <span className="not-found-illustration__leaf">🌿</span>
    </div>
    <p className="not-found-page__eyebrow">Oops, wrong aisle!</p>
    <h1>We can’t find that page</h1>
    <p className="not-found-page__message">
      The page may have moved or the link might be out of stock. Let’s get you
      back to something fresh.
    </p>
    <div className="not-found-page__actions">
      <Link to="/">
        <FiArrowLeft aria-hidden="true" />
        Back to Home
      </Link>
      <Link to="/shop/fruits-vegetables">
        Browse Categories
        <FiArrowRight aria-hidden="true" />
      </Link>
    </div>
  </section>
);

export default Not_Found;
