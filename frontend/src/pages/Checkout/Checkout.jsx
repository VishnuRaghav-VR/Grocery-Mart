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

const previewItems = [
  {
    id: "milk",
    name: "Full Cream Milk",
    size: "500 ml",
    quantity: 2,
    total: "₹76",
    image:
      "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=160&q=80",
  },
  {
    id: "apples",
    name: "Fresh Red Apples",
    size: "4 pcs",
    quantity: 1,
    total: "₹120",
    image:
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=160&q=80",
  },
  {
    id: "bread",
    name: "Whole Wheat Bread",
    size: "400 g",
    quantity: 1,
    total: "₹45",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=160&q=80",
  },
];

const previewSummary = {
  itemTotal: "₹241",
  deliveryCharge: "₹25",
  handlingCharge: "₹5",
  discount: "-₹20",
  payableAmount: "₹251",
};

const checkoutSteps = [
  { label: "Cart", state: "is-complete" },
  { label: "Address", state: "is-active" },
  { label: "Payment", state: "" },
  { label: "Confirm", state: "" },
];

const Checkout = ({
  addresses = previewAddresses,
  slots = previewSlots,
  paymentOptions = previewPaymentOptions,
  items = previewItems,
  summary = previewSummary,
  isLoading = false,
  onOpenCart,
}) => {
  if (isLoading) return <LoadingSkeleton variant="checkout" count={3} />;

  return (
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
              {step.state === "is-complete" ? <FiCheck aria-hidden="true" /> : index + 1}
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

    <div className="checkout-layout">
      <div className="checkout-main">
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
                  ?.scrollIntoView({ behavior: "smooth", block: "center" })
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

          <div className="checkout-address-form" id="checkout-address-form">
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
                <input type="text" placeholder="Enter your street address" />
              </label>
              <label className="checkout-address-form__field--wide">
                Area and landmark
                <input type="text" placeholder="Nearby landmark (optional)" />
              </label>
              <label>
                City
                <input type="text" placeholder="City" />
              </label>
              <label>
                Postal code
                <input type="text" inputMode="numeric" placeholder="Postal code" />
              </label>
            </div>
            <button type="button" className="checkout-address-form__save">
              Save address
            </button>
          </div>
        </section>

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

      <OrderSummary items={items} summary={summary} />
    </div>
  </section>
  );
};

export default Checkout;
