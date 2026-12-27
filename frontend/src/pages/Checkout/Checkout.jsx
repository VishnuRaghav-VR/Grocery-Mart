import {
  FiBriefcase,
  FiCheck,
  FiCreditCard,
  FiDollarSign,
  FiHome,
  FiMapPin,
  FiPocket,
  FiPlus,
  FiSmartphone,
} from "react-icons/fi";
import {
  AddressCard,
  DeliverySlot,
  OrderSummary,
  PaymentOption,
} from "../../components/Checkout/Checkout_Components";
import { LoadingSkeleton } from "../../components/Customer_UI/Customer_UI";
import "./Checkout.css";
import { useCart } from "../../contexts/useCart";

const previewAddresses = [
  {
    id: "home",
    label: "Home",
    icon: FiHome,
    name: "Aarav Sharma",
    address: "24 Green Park, near City Garden, New Delhi, 110016",
    phone: "+91 98765 43210",
  },
  {
    id: "work",
    label: "Work",
    icon: FiBriefcase,
    name: "Aarav Sharma",
    address: "8th Floor, Orion Tower, Connaught Place, New Delhi, 110001",
    phone: "+91 98765 43210",
  },
];

const previewSlots = [
  { id: "evening", date: "Today", time: "6:00 PM - 8:00 PM", price: "Free" },
  {
    id: "morning",
    date: "Tomorrow",
    time: "9:00 AM - 11:00 AM",
    price: "Free",
  },
  {
    id: "afternoon",
    date: "Tomorrow",
    time: "12:00 PM - 2:00 PM",
    price: "Free",
  },
  {
    id: "evening-tomorrow",
    date: "Tomorrow",
    time: "6:00 PM - 8:00 PM",
    price: "Free",
  },
];

const previewPaymentOptions = [
  {
    id: "cod",
    label: "Cash on Delivery",
    description: "Pay when your order arrives",
    icon: FiDollarSign,
  },
  {
    id: "card",
    label: "Credit / Debit Card",
    description: "Visa, Mastercard and more",
    icon: FiCreditCard,
  },
  {
    id: "upi",
    label: "UPI",
    description: "Google Pay, PhonePe, BHIM",
    icon: FiSmartphone,
  },
  {
    id: "wallet",
    label: "Wallet",
    description: "Pay using your preferred wallet",
    icon: FiPocket,
  },
];

const checkoutSteps = [
  { label: "Cart", state: "is-complete" },
  { label: "Address", state: "is-active" },
  { label: "Payment", state: "" },
  { label: "Confirm", state: "" },
];

/*
 * Props:
 * - addresses/slots/paymentOptions: local preview arrays with defaults
 * - items: App.jsx receives it from CartContext and passes it to this route
 * - onOpenCart: App.jsx openCart callback
 * - summary/isLoading: optional props from the parent; currently not required by App
 */
const Checkout = ({
  addresses = previewAddresses,
  slots = previewSlots,
  paymentOptions = previewPaymentOptions,
  isLoading = false,
  onOpenCart,
}) => {
  const { cartQuote } = useCart();
  const items = cartQuote?.items ?? [];
  const formatPrice = (amount) => `₹${amount.toFixed(2)}`;
  const orderSummary = {
    itemTotal: formatPrice(Number(cartQuote?.subtotal ?? 0)),
    deliveryCharge: formatPrice(Number(cartQuote?.delivery_charge ?? 0)),
    handlingCharge: formatPrice(Number(cartQuote?.handling_charge ?? 0)),
    discount: formatPrice(Number(cartQuote?.discount ?? 0)),
    payableAmount: formatPrice(Number(cartQuote?.total ?? 0)),
  };

  

  return (
    <>
      {isLoading ? (
        <>
          <p className="checkout-loading-message">
            Loading your checkout details...
          </p>
          <LoadingSkeleton variant="checkout" count={3} />
        </>
      ) : (
        <section className="checkout-page">
          <header className="checkout-page__header">
            <div>
              <p>Almost time for something fresh</p>
              <h1>Checkout</h1>
            </div>
            <span className="checkout-page__preview-badge">
              <FiMapPin aria-hidden="true" />
              Preview checkout
            </span>
          </header>

          <nav className="checkout-steps" aria-label="Checkout progress">
            <ol>
              {checkoutSteps.map((step, index) => (
                <li className={step.state} key={step.label}>
                  <span className="checkout-steps__indicator">
                    {step.state === "is-complete" ? (
                      <FiCheck aria-hidden="true" />
                    ) : (
                      index + 1
                    )}
                  </span>
                  {step.label === "Cart" ? (
                    <button
                      type="button"
                      className="checkout-steps__label"
                      onClick={onOpenCart}
                    >
                      {step.label}
                    </button>
                  ) : (
                    <span className="checkout-steps__label">{step.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {/* Main checkout form alongside the order summary */}
          <div className="checkout-layout">
            <div className="checkout-main">
              {/* Delivery address selection and address form */}
              <section className="checkout-panel">
                <header className="checkout-section-heading">
                  <div className="checkout-section-heading__title">
                    <span>01</span>
                    <div>
                      <h2>Delivery address</h2>
                      <p>Choose where you’d like your order delivered</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="checkout-add-address"
                    onClick={() =>
                      document
                        .getElementById("checkout-address-form")
                        ?.scrollIntoView({
                          behavior: "smooth",
                          block: "center",
                        })
                    }
                  >
                    <FiPlus aria-hidden="true" />
                    Add address
                  </button>
                </header>

                <div className="checkout-address-grid">
                  {addresses.map((address, index) => (
                    <AddressCard
                      key={address.id}
                      address={address}
                      selected={index === 0}
                    />
                  ))}
                </div>

                <div
                  className="checkout-address-form"
                  id="checkout-address-form"
                >
                  <div className="checkout-address-form__heading">
                    <span className="checkout-address-form__icon">
                      <FiMapPin aria-hidden="true" />
                    </span>
                    <div>
                      <h3>Add a new address</h3>
                      <p>Enter your delivery details</p>
                    </div>
                  </div>
                  <div className="checkout-address-form__fields">
                    <label>
                      Full name
                      <input type="text" placeholder="e.g. Aarav Sharma" />
                    </label>
                    <label>
                      Phone number
                      <input type="tel" placeholder="+91 00000 00000" />
                    </label>
                    <label className="checkout-address-form__field--wide">
                      House / flat / street
                      <input
                        type="text"
                        placeholder="Enter your street address"
                      />
                    </label>
                    <label className="checkout-address-form__field--wide">
                      Area and landmark
                      <input
                        type="text"
                        placeholder="Nearby landmark (optional)"
                      />
                    </label>
                    <label>
                      City
                      <input type="text" placeholder="City" />
                    </label>
                    <label>
                      Postal code
                      <input
                        type="text"
                        inputMode="numeric"
                        placeholder="Postal code"
                      />
                    </label>
                  </div>
                  <button type="button" className="checkout-address-form__save">
                    Save address
                  </button>
                </div>
              </section>

              {/* Available delivery windows */}
              <section className="checkout-panel">
                <header className="checkout-section-heading">
                  <div className="checkout-section-heading__title">
                    <span>02</span>
                    <div>
                      <h2>Delivery time</h2>
                      <p>Select a convenient delivery slot</p>
                    </div>
                  </div>
                </header>
                <div className="checkout-slot-grid">
                  {slots.map((slot, index) => (
                    <DeliverySlot
                      key={slot.id}
                      slot={slot}
                      selected={index === 0}
                    />
                  ))}
                </div>
              </section>

              {/* Payment choices */}
              <section className="checkout-panel">
                <header className="checkout-section-heading">
                  <div className="checkout-section-heading__title">
                    <span>03</span>
                    <div>
                      <h2>Payment method</h2>
                      <p>Choose how you’d like to pay</p>
                    </div>
                  </div>
                </header>
                <div className="checkout-payment-grid">
                  {paymentOptions.map((option, index) => (
                    <PaymentOption
                      key={option.id}
                      option={option}
                      selected={index === 0}
                    />
                  ))}
                </div>
              </section>
            </div>

            {/* Itemized charges and order submission */}
            <OrderSummary items={items} summary={orderSummary} />
          </div>
        </section>
      )}
    </>
  );
};

export default Checkout;
