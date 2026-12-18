import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  FiCheck,
  FiClock,
  FiCreditCard,
  FiHelpCircle,
  FiMapPin,
  FiPackage,
  FiTruck,
} from "react-icons/fi";
import {
  ConfirmationModal,
  ToastSnackbar,
} from "../../components/Customer_UI/Customer_UI";
import { customerOrders } from "../../data/Customer_Data";
import "./Order_Details.css";

const deliveryStages = [
  { label: "Order placed", detail: "We’ve received your order", icon: FiCheck },
  { label: "Preparing order", detail: "Your items are being packed", icon: FiPackage },
  { label: "Out for delivery", detail: "Your delivery partner is on the way", icon: FiTruck },
  { label: "Delivered", detail: "Enjoy your fresh groceries", icon: FiCheck },
];

const Order_Details = () => {
  const { state } = useLocation();
  const { orderId } = useParams();
  const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);
  const [isCancelToastOpen, setIsCancelToastOpen] = useState(false);
  const order =
    state?.order ||
    customerOrders.find((item) => item.id === orderId) ||
    customerOrders[0];

  return (
    <section className="order-details-page">
      <header className="order-details-page__header">
        <div>
          <Link to="/orders">My Orders</Link>
          <h1>Order details</h1>
          <span>{order.id} · Placed {order.date}</span>
        </div>
        <span className={`order-status order-status--${order.statusKey}`}>
          {order.status}
        </span>
      </header>

      <div className="order-details-page__layout">
        {/* Tracking timeline, purchased items, and delivery destination */}
        <div className="order-details-page__main">
          <section className="order-details-panel order-details-tracking">
            <header>
              <span className="order-details-panel__icon">
                <FiTruck aria-hidden="true" />
              </span>
              <div>
                <h2>Track your order</h2>
                <p>{order.deliveryDate}</p>
              </div>
            </header>
            <ol className="order-details-timeline">
              {deliveryStages.map((stage, index) => {
                const StageIcon = stage.icon;
                const isComplete = index < 3;
                const isCurrent = index === 2;

                return (
                  <li
                    className={`${isComplete ? "is-complete" : ""}${isCurrent ? " is-current" : ""}`}
                    key={stage.label}
                  >
                    <span className="order-details-timeline__marker">
                      {isComplete ? (
                        <StageIcon aria-hidden="true" />
                      ) : (
                        <FiClock aria-hidden="true" />
                      )}
                    </span>
                    <div>
                      <strong>{stage.label}</strong>
                      <p>{stage.detail}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          <section className="order-details-panel">
            <header className="order-details-panel__heading">
              <div>
                <h2>Items in your order</h2>
                <p>{order.items.length} products</p>
              </div>
            </header>
            <div className="order-details-items">
              {order.items.map((item) => (
                <article className="order-details-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div className="order-details-item__copy">
                    <h3>{item.name}</h3>
                    <p>{item.size}</p>
                    <span>Quantity: {item.quantity}</span>
                  </div>
                  <strong>{item.price}</strong>
                </article>
              ))}
            </div>
          </section>

          <section className="order-details-panel order-details-address">
            <header>
              <span className="order-details-panel__icon">
                <FiMapPin aria-hidden="true" />
              </span>
              <div>
                <h2>Delivery address</h2>
                <p>{order.address.name}</p>
              </div>
            </header>
            <p>{order.address.text}</p>
            <span>{order.address.phone}</span>
          </section>
        </div>

        {/* Payment details, bill totals, and support actions */}
        <aside className="order-details-page__aside">
          <section className="order-details-panel order-details-payment">
            <span className="order-details-panel__icon">
              <FiCreditCard aria-hidden="true" />
            </span>
            <div>
              <h2>Payment method</h2>
              <p>{order.paymentMethod}</p>
            </div>
          </section>

          <section className="order-details-panel order-details-bill">
            <h2>Bill summary</h2>
            <div><span>Item total</span><span>{order.bill.itemTotal}</span></div>
            <div><span>Delivery charge</span><span>{order.bill.delivery}</span></div>
            <div><span>Handling charge</span><span>{order.bill.handling}</span></div>
            <div className="order-details-bill__discount">
              <span>Discount</span><span>{order.bill.discount}</span>
            </div>
            <div className="order-details-bill__total">
              <strong>Total paid</strong><strong>{order.bill.payable}</strong>
            </div>
          </section>

          <section className="order-details-panel order-details-help">
            <h2>Need anything else?</h2>
            <p>We’re here to help with your order.</p>
            <Link to="/help">
              <FiHelpCircle aria-hidden="true" />
              Need Help
            </Link>
            <button type="button" onClick={() => setIsCancelDialogOpen(true)}>
              Cancel Order
            </button>
          </section>
        </aside>
      </div>

      {/* Confirmation dialog and cancellation feedback */}
      <ConfirmationModal
        isOpen={isCancelDialogOpen}
        title="Cancel this order?"
        message="This is a preview confirmation. Your order will not be cancelled."
        confirmLabel="Confirm"
        onClose={() => setIsCancelDialogOpen(false)}
        onConfirm={() => {
          setIsCancelDialogOpen(false);
          setIsCancelToastOpen(true);
        }}
      />
      {isCancelToastOpen && (
        <ToastSnackbar
          type="warning"
          message="This is a preview. The order has not been cancelled."
          onDismiss={() => setIsCancelToastOpen(false)}
        />
      )}
    </section>
  );
};

export default Order_Details;
