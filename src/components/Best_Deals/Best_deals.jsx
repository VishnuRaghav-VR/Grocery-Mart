import "./Best_deals.css";
import { Link } from "react-router-dom";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { useState } from "react";
import { bestDeals } from "../../data/data";

const Best_deals = () => {

  const [cart, setCart] = useState([]);


  return (
    <>
      <div className="best-deals__content">
        <div className="best-deals__header">
          <h2>🔥 Best Deals for You 🔥</h2>
          <Link to="/best-deals" className="view-all-link">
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
                  <button
                    className="best-deals__card-button"
                    onClick={() => {
                      setCart([...cart, deal]);
                      alert(`Added ${deal.name} to cart!`);
                    }}
                  >
                    <AiOutlineShoppingCart size={20} />
                    Add to Cart
                  </button>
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
