import { Link } from "react-router-dom";
import { FiArrowRight, FiRotateCcw } from "react-icons/fi";
import "./OrderCard.css";

// order prop comes from Orders.jsx: each item in the orders array.
const OrderCard = ({ order }) => (
  <article className="order-card">
    <header className="order-card__header">
      <div>
        <p>Order ID</p>
        <strong>{order.id}</strong>
      </div>
      <span className={`order-status order-status--${order.statusKey}`}>
        {order.status}
      </span>
    </header>

    <div className="order-card__meta">
      <span>Placed on {order.date}</span>
      <strong>{order.total}</strong>
    </div>

    <div className="order-card__items">
      {order.items.map((item) => (
        <div className="order-card__item" key={item.id}>
          <img src={item.image} alt="" />
          <span>{item.name}</span>
          <span>×{item.quantity}</span>
        </div>
      ))}
    </div>

    <footer className="order-card__actions">
      <Link
        to={`/orders/${order.id}`}
        state={{ order }}
        className="order-card__details"
      >
        View Details
        <FiArrowRight aria-hidden="true" />
      </Link>
      <button type="button" className="order-card__reorder">
        <FiRotateCcw aria-hidden="true" />
        Reorder
      </button>
    </footer>
  </article>
);

export default OrderCard;
