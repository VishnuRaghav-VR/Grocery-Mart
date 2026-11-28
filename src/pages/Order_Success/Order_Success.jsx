import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCheck,
  FiClock,
  FiDownload,
  FiMapPin,
  FiPackage,
} from "react-icons/fi";
import { customerOrders } from "../../data/Customer_Data";
import "./Order_Success.css";

const order = customerOrders[0];

const Order_Success = () => (
  <section className="order-success">
    <div className="order-success__card">
      <div className="order-success__check" aria-hidden="true">
        <FiCheck />
      </div>
      <p className="order-success__eyebrow">Thank you for shopping with us</p>
      <h1>Order Placed Successfully</h1>
      <p className="order-success__message">
        Your fresh groceries are being prepared. We’ll keep you updated.
      </p>

      <div className="order-success__meta">
        <div>
          <span>Order ID</span>
          <strong>{order.id}</strong>
        </div>
        <div>
          <span>Order date</span>
          <strong>{order.date}</strong>
        </div>
      </div>

      <div className="order-success__delivery">
        <FiClock aria-hidden="true" />
        <div>
          <span>Estimated delivery</span>
          <strong>{order.deliveryDate}</strong>
        </div>
      </div>

      <div className="order-success__content">
        <section>
          <h2><FiPackage aria-hidden="true" /> Items in your order</h2>
          {order.items.map((item) => (
            <div className="order-success__item" key={item.id}>
              <img src={item.image} alt="" />
              <span>{item.name} <small>×{item.quantity}</small></span>
              <strong>{item.price}</strong>
            </div>
          ))}
        </section>
        <section className="order-success__address">
          <h2><FiMapPin aria-hidden="true" /> Delivering to</h2>
          <strong>{order.address.name}</strong>
          <p>{order.address.text}</p>
          <p>{order.address.phone}</p>
        </section>
      </div>

      <div className="order-success__payable">
        <span>Total payable</span>
        <strong>{order.bill.payable}</strong>
      </div>

      <div className="order-success__actions">
        <Link to={`/orders/${order.id}`} state={{ order }}>
          Track Order
          <FiArrowRight aria-hidden="true" />
        </Link>
        <Link to="/orders">
          View My Orders
          <FiArrowRight aria-hidden="true" />
        </Link>
        <Link to="/">Continue Shopping</Link>
        <button type="button">
          <FiDownload aria-hidden="true" />
          Download Invoice
        </button>
      </div>
      <p className="order-success__preview-note">Order confirmation preview</p>
    </div>
  </section>
);

export default Order_Success;
