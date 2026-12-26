import {
  FiCheck,
  FiChevronRight,
  FiEdit2,
  FiShield,
  FiTruck,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import "./Checkout_Components.css";

// address comes from previewAddresses; selected is set by the parent map index.
export const AddressCard = ({ address, selected = false }) => {
  const AddressIcon = address.icon;

  return (
    <article
      className={`checkout-address-card${selected ? " is-selected" : ""}`}
    >
      <div className="checkout-address-card__top">
        <span className="checkout-address-card__icon">
          <AddressIcon aria-hidden="true" />
        </span>
        <span className="checkout-radio" aria-hidden="true">
          {selected && <FiCheck />}
        </span>
      </div>
      <div className="checkout-address-card__label-row">
        <h3>{address.label}</h3>
        {selected && <span className="checkout-selected-label">Selected</span>}
      </div>
      <p className="checkout-address-card__name">{address.name}</p>
      <p className="checkout-address-card__details">{address.address}</p>
      <p className="checkout-address-card__phone">{address.phone}</p>
      <button type="button" className="checkout-address-card__edit">
        <FiEdit2 aria-hidden="true" />
        Edit
      </button>
    </article>
  );
};

// slot comes from previewSlots; selected is set by the parent map index.
export const DeliverySlot = ({ slot, selected = false }) => (
  <article
    className={`checkout-slot${selected ? " is-selected" : ""}`}
    aria-current={selected ? "true" : undefined}
  >
    <span className="checkout-slot__radio" aria-hidden="true">
      {selected && <FiCheck />}
    </span>
    <span className="checkout-slot__icon">
      <FiTruck aria-hidden="true" />
    </span>
    <span className="checkout-slot__copy">
      <strong>{slot.time}</strong>
      <span>{slot.date}</span>
    </span>
    <span className="checkout-slot__price">{slot.price}</span>
  </article>
);

// option comes from previewPaymentOptions; selected is set by the parent map index.
export const PaymentOption = ({ option, selected = false }) => {
  const PaymentIcon = option.icon;

  return (
    <article
      className={`checkout-payment-option${selected ? " is-selected" : ""}`}
      aria-current={selected ? "true" : undefined}
    >
      <span className="checkout-payment-option__icon">
        <PaymentIcon aria-hidden="true" />
      </span>
      <span className="checkout-payment-option__copy">
        <strong>{option.label}</strong>
        <span>{option.description}</span>
      </span>
      <span className="checkout-payment-option__radio" aria-hidden="true">
        {selected && <span />}
      </span>
    </article>
  );
};

/*
 * Props:
 * - items: Checkout.jsx cart items
 * - summary: Checkout.jsx computed orderSummary
 */
export const OrderSummary = ({ items, summary }) => (
  <aside className="checkout-summary">
    <div className="checkout-summary__heading">
      <div>
        <p>Almost there</p>
        <h2>Order Summary</h2>
      </div>
      <span>{items.length} items</span>
    </div>

    <div className="checkout-summary__items">
      {items.map((item) => (
        <article
          className="checkout-summary-item"
          key={item.product_id ?? item.id}
        >
          <img src={item.image_url || item.image} alt={item.name} />
          <div className="checkout-summary-item__details">
            <h3>{item.name}</h3>
            <p>
              {item.size && <>{item.size} <span>·</span> </>}
              Qty {item.quantity}
            </p>
          </div>
          <strong>
            ₹{(
              Number(
                item.line_total ??
                  Number(item.unit_price ?? item.priceAmount ?? item.price) *
                    item.quantity,
              )
            ).toFixed(2)}
          </strong>
        </article>
      ))}
    </div>

    <div className="checkout-summary__charges">
      <div>
        <span>Item total</span>
        <span>{summary.itemTotal}</span>
      </div>
      <div>
        <span>Delivery charge</span>
        <span>{summary.deliveryCharge}</span>
      </div>
      <div>
        <span>Handling charge</span>
        <span>{summary.handlingCharge}</span>
      </div>
      <div className="checkout-summary__discount">
        <span>Discount</span>
        <span>{summary.discount}</span>
      </div>
    </div>

    <div className="checkout-summary__total">
      <strong>Payable amount</strong>
      <strong>{summary.payableAmount}</strong>
    </div>

    <Link to="/order-success" className="checkout-summary__place-order">
      Place Order
      <FiChevronRight aria-hidden="true" />
    </Link>
    <p className="checkout-summary__secure">
      <FiShield aria-hidden="true" />
      Secure checkout · Order preview only
    </p>
  </aside>
);
