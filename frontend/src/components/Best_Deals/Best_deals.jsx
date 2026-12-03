import "./Best_deals.css";
import { Link } from "react-router-dom";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { bestDeals } from "../../data/data";
import Cart_Quantity_Control from "../Cart_Quantity_Control/Cart_Quantity_Control";

const Best_deals = () => {
  return (
    <>
      <div className="best-deals__content">
        <div className="best-deals__header">
          <h2>🔥 Best Deals for You 🔥</h2>
          <Link to="/offers" className="view-all-link">
            View All →
          </Link>
        </div>

        <div className="best-deals__container">
          <div className="best-deals__grid">
            {bestDeals.map((deal) => (
              <div className="best-deals__card" key={deal.id}>
                <Link
                  className="best-deals__product-link"
                  to={`/product/${deal.id}`}
                  state={{ product: { ...deal, category: "Best Deals" } }}
                >
                  <div className="best-deals__card-image">
                    <img src={deal.image} alt={deal.name} />
                    <span className="best-deals__card-offer">
                      {deal.offer} OFF
                    </span>
                  </div>
                </Link>
                <div className="best-deals__card-content">
                  <Link
                    className="best-deals__product-link"
                    to={`/product/${deal.id}`}
                    state={{ product: { ...deal, category: "Best Deals" } }}
                  >
                    <h3>{deal.name}</h3>
                    <p className="best-deals__card-price">
                      {deal.price} <del>{deal.oldPrice}</del>
                    </p>
                  </Link>
                  <Cart_Quantity_Control
                    product={{ ...deal, category: "Best Deals" }}
                    buttonClassName="best-deals__card-button"
                    controlClassName="cart-quantity-control--wide"
                  >
                    <AiOutlineShoppingCart size={20} />
                    Add to Cart
                  </Cart_Quantity_Control>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Best_deals;
