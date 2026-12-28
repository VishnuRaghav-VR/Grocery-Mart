import {
  FiCheck,
  FiChevronRight,
  FiEdit2,
  FiShield,
  FiTruck,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import { useCart } from "../../contexts/useCart";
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

export const OrderSummary = () => {
  const { cartQuote, quoteLoading, quoteError, onRetry } = useCart();
  const items = cartQuote?.items ?? [];
  const formatPrice = (amount) => `₹${amount.toFixed(2)}`;
  const summary = {
    itemTotal: formatPrice(Number(cartQuote?.subtotal ?? 0)),
    deliveryCharge: formatPrice(Number(cartQuote?.delivery_charge ?? 0)),
    handlingCharge: formatPrice(Number(cartQuote?.handling_charge ?? 0)),
    discount: formatPrice(Number(cartQuote?.discount ?? 0)),
    payableAmount: formatPrice(Number(cartQuote?.total ?? 0)),
  };
  const hasItems = items.length > 0;
  const showSkeleton = quoteLoading || !summary;
  const showError = !quoteLoading && Boolean(quoteError);
  const isPlaceOrderBlocked = quoteLoading || Boolean(quoteError) || !summary;

  const renderValue = (value) =>
    showSkeleton ? (
      <span className="checkout-summary__skeleton" aria-hidden="true" />
    ) : (
      <span className="checkout-summary__value">{value}</span>
    );

  return (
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

      {!hasItems && (
        <p className="checkout-summary__empty">Your cart is empty</p>
      )}

      {hasItems && (
        <>
          <div
            className="checkout-summary__status"
            role="status"
            aria-live="polite"
          >
            {quoteLoading && (
              <span className="checkout-summary__status-inner">
                <span className="checkout-summary__spinner" aria-hidden="true" />
                <span>Calculating total...</span>
              </span>
            )}
          </div>

          {showError ? (
            <div className="checkout-summary__error" role="alert">
              <p>{quoteError}</p>
              {onRetry && (
                <button type="button" onClick={()=> onRetry()}>
                  Try again
                </button>
              )}
            </div>
          ) : (
            <>
              <div
                className="checkout-summary__charges"
                aria-busy={quoteLoading}
              >
                <div>
                  <span>Item total</span>
                  {renderValue(summary?.itemTotal)}
                </div>
                <div>
                  <span>Delivery charge</span>
                  {renderValue(summary?.deliveryCharge)}
                </div>
                <div>
                  <span>Handling charge</span>
                  {renderValue(summary?.handlingCharge)}
                </div>
                <div className="checkout-summary__discount">
                  <span>Discount</span>
                  {renderValue(summary?.discount)}
                </div>
              </div>

              <div className="checkout-summary__total">
                <strong>Payable amount</strong>
                <strong>{renderValue(summary?.payableAmount)}</strong>
              </div>
            </>
          )}

          <Link
            to="/order-success"  
            className={`checkout-summary__place-order${
              isPlaceOrderBlocked ? " is-disabled" : ""
            }`}
            aria-disabled={isPlaceOrderBlocked}
            tabIndex={isPlaceOrderBlocked ? -1 : undefined}
            onClick={(event) => {
              if (isPlaceOrderBlocked) event.preventDefault();
            }}
          >
            Place Order
            <FiChevronRight aria-hidden="true" />
          </Link>

          <p className="checkout-summary__secure">
            <FiShield aria-hidden="true" />
            Secure checkout · Order preview only
          </p>
        </>
      )}
    </aside>
  );
};

export default OrderSummary;
