import "./Best_deals.css";
import { Link } from "react-router-dom";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { useState } from "react";
const deals = [
  {
    id: 1,
    name: "Fresh Apples",
    offer: "20%",
    price: "$10.99",
    oldPrice: "$13.99",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqqZuoB6e2wqBjKpc3vjADYZUI8Vn0PC8wzerKpPZskw&s=10",
  },
  {
    id: 2,
    name: "Fresh Apples",
    offer: "29%",
    price: "$10.99",
    oldPrice: "$13.99",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqqZuoB6e2wqBjKpc3vjADYZUI8Vn0PC8wzerKpPZskw&s=10",
  },
  {
    id: 3,
    name: "Fresh Apples",
    offer: "25%",
    price: "$10.99",
    oldPrice: "$13.99",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqqZuoB6e2wqBjKpc3vjADYZUI8Vn0PC8wzerKpPZskw&s=10",
  },
  {
    id: 4,
    name: "Fresh Apples",
    offer: "21%",
    price: "$10.99",
    oldPrice: "$13.99",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqqZuoB6e2wqBjKpc3vjADYZUI8Vn0PC8wzerKpPZskw&s=10",
  },
];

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
            {deals.map((deal) => (
              <div className="best-deals__card" key={deal.id}>
                <div className="best-deals__card-image">
                  <img src={deal.image} alt={deal.name} />
                  <span className="best-deals__card-offer">
                    {deal.offer} OFF
                  </span>
                </div>
                <div className="best-deals__card-content">
                  <h3>{deal.name}</h3>
                  <p className="best-deals__card-price">
                    {deal.price} <del>{deal.oldPrice}</del>
                  </p>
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
