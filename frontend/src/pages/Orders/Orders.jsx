import { FiPackage } from "react-icons/fi";
import OrderCard from "../../components/OrderCard/OrderCard";
import {
  EmptyState,
  LoadingSkeleton,
} from "../../components/Customer_UI/Customer_UI";
import { customerOrders } from "../../data/Customer_Data";
import "./Orders.css";

const filters = [
  "All",
  "Processing",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

/*
 * Props:
 * - orders: caller route/page; defaults to customerOrders from Customer_Data.js
 * - isLoading: caller, optional; defaults to false
 */
const Orders = ({ orders = customerOrders, isLoading = false }) => (
  <section className="orders-page">
    <header className="orders-page__header">
      <div>
        <p className="orders-page__eyebrow">Your grocery history</p>
        <h1>My Orders</h1>
      </div>
      <span className="orders-page__count">
        <FiPackage aria-hidden="true" />
        {orders.length} {orders.length === 1 ? "order" : "orders"}
      </span>
    </header>

    <nav className="orders-page__filters" aria-label="Filter orders">
      {filters.map((filter, index) => (
        <button
          type="button"
          className={index === 0 ? "is-active" : ""}
          key={filter}
        >
          {filter}
        </button>
      ))}
    </nav>

    {isLoading ? (
      <LoadingSkeleton variant="orders" count={3} />
    ) : orders.length > 0 ? (
      <div className="orders-page__list">
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    ) : (
      <EmptyState type="orders" />
    )}
  </section>
);

export default Orders;
