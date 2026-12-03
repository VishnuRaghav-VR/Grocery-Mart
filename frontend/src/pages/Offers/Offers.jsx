import { Link } from "react-router-dom";
import { FiTag } from "react-icons/fi";
import { bestDeals } from "../../data/data";
import Cart_Quantity_Control from "../../components/Cart_Quantity_Control/Cart_Quantity_Control";
import "./Offers.css";

const Offers = () => {
  return (
    <section className="offers-page">
    <header className="offers-page__header">
      <span aria-hidden="true"><FiTag /></span>
      <p>Fresh picks, special prices</p>
      <h1>Offers &amp; Best Deals</h1>
      <Link to="/categories">Continue shopping</Link>
    </header>
    <div className="offers-page__grid">
      {bestDeals.map((deal) => (
        <article className="offers-card" key={deal.id}>
          <Link
            className="offers-card__product"
            to={`/product/${deal.id}`}
            state={{ product: { ...deal, category: "Best Deals" } }}
          >
            <div className="offers-card__image">
              <img src={deal.image} alt={deal.name} loading="lazy" />
              <span>{deal.offer} OFF</span>
            </div>
            <h2>{deal.name}</h2>
          </Link>
          <div className="offers-card__footer">
            <p>
              <strong>{deal.price}</strong>
              <del>{deal.oldPrice}</del>
            </p>
            <Cart_Quantity_Control
              product={{ ...deal, category: "Best Deals" }}
            >
              Add to Cart
            </Cart_Quantity_Control>
          </div>
        </article>
      ))}
    </div>
  </section>
  );
};

export default Offers;