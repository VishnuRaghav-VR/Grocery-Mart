import {
  FiAlertCircle,
  FiAlertTriangle,
  FiCheckCircle,
  FiHeart,
  FiInfo,
  FiLogOut,
  FiMapPin,
  FiPackage,
  FiPlus,
  FiSearch,
  FiShoppingCart,
  FiTrash2,
  FiX,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import "./Customer_UI.css";

const emptyStates = {
  cart: {
    icon: FiShoppingCart,
    title: "Your cart is empty",
    message: "Add a few fresh favourites and they’ll show up here.",
    action: "Browse groceries",
  },
  wishlist: {
    icon: FiHeart,
    title: "Nothing saved just yet",
    message: "Save products you love and find them here anytime.",
    action: "Explore products",
  },
  search: {
    icon: FiSearch,
    title: "No results found",
    message: "Try a different search or browse our popular categories.",
    action: "Browse categories",
  },
  address: {
    icon: FiMapPin,
    title: "No saved addresses",
    message: "Add a delivery address to make checkout quicker.",
    action: "Add an address",
  },
  orders: {
    icon: FiPackage,
    title: "No orders yet",
    message: "Your orders will appear here after you place one.",
    action: "Start shopping",
  },
};

const toastVariants = {
  success: { icon: FiCheckCircle, label: "Success" },
  error: { icon: FiAlertCircle, label: "Error" },
  warning: { icon: FiAlertTriangle, label: "Warning" },
  info: { icon: FiInfo, label: "Information" },
};

// Loading placeholders and empty-result prompts shared across pages.
export const LoadingSkeleton = ({ variant = "card", count = 3 }) => {
  if (variant === "product-detail") {
    return (
      <div className="customer-skeleton customer-skeleton--detail" aria-label="Loading product">
        <div className="customer-skeleton__block customer-skeleton__detail-image" />
        <div className="customer-skeleton__detail-copy">
          <div className="customer-skeleton__block customer-skeleton__line" />
          <div className="customer-skeleton__block customer-skeleton__line customer-skeleton__line--wide" />
          <div className="customer-skeleton__block customer-skeleton__line" />
          <div className="customer-skeleton__block customer-skeleton__price" />
          <div className="customer-skeleton__block customer-skeleton__button" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`customer-skeleton customer-skeleton--${variant}`}
      aria-label={`Loading ${variant}`}
    >
      {Array.from({ length: count }, (_, index) => (
        <div className="customer-skeleton__card" key={index}>
          <div className="customer-skeleton__block customer-skeleton__image" />
          <div className="customer-skeleton__block customer-skeleton__line customer-skeleton__line--wide" />
          <div className="customer-skeleton__block customer-skeleton__line" />
          {variant === "orders" && (
            <div className="customer-skeleton__block customer-skeleton__button" />
          )}
        </div>
      ))}
    </div>
  );
};

export const EmptyState = ({
  type = "orders",
  title,
  message,
  actionLabel,
  actionTo,
  onAction,
}) => {
  const content = emptyStates[type] || emptyStates.orders;
  const EmptyIcon = content.icon;

  return (
    <section className="customer-empty-state">
      <span className="customer-empty-state__icon" aria-hidden="true">
        <EmptyIcon />
      </span>
      <h2>{title || content.title}</h2>
      <p>{message || content.message}</p>
      {(actionLabel || content.action) && (
        actionTo ? (
          <Link className="customer-empty-state__action" to={actionTo}>
            {actionLabel || content.action}
          </Link>
        ) : (
          <button type="button" onClick={onAction}>
            {actionLabel || content.action}
          </button>
        )
      )}
    </section>
  );
};

// Product card used when an item cannot currently be purchased.
export const OutOfStockCard = ({ product }) => (
  <article className="customer-out-of-stock">
    <Link
      className="customer-out-of-stock__product"
      to={`/product/${product.id}`}
      state={{ product }}
    >
      <div className="customer-out-of-stock__image">
        <img src={product.image} alt={product.name} />
        <span>Out of stock</span>
      </div>
      <h3>{product.name}</h3>
    </Link>
    <p>{product.price}</p>
    <button type="button" disabled>
      Currently unavailable
    </button>
  </article>
);

// Reusable notifications and customer confirmation/address dialogs.
export const ToastSnackbar = ({
  type = "info",
  message,
  inline = false,
  onDismiss,
}) => {
  const variant = toastVariants[type] || toastVariants.info;
  const ToastIcon = variant.icon;

  return (
    <div
      className={`customer-toast${inline ? " customer-toast--inline" : ""} customer-toast--${type}`}
      role={type === "error" ? "alert" : "status"}
      aria-live={type === "error" ? "assertive" : "polite"}
    >
      <ToastIcon aria-hidden="true" />
      <div>
        <strong>{variant.label}</strong>
        <p>{message}</p>
      </div>
      {onDismiss && (
        <button
          type="button"
          aria-label="Dismiss notification"
          onClick={onDismiss}
        >
          <FiX aria-hidden="true" />
        </button>
      )}
    </div>
  );
};

export const ConfirmationModal = ({
  isOpen,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmLabel = "Confirm",
  onClose,
  onConfirm,
  intent = "danger",
}) => {
  if (!isOpen) return null;

  const IntentIcon = intent === "logout" ? FiLogOut : FiTrash2;

  return (
    <div className="customer-modal">
      <button
        type="button"
        className="customer-modal__backdrop"
        aria-label="Close dialog"
        onClick={onClose}
      />
      <section
        className="customer-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="customer-modal-title"
      >
        <button
          type="button"
          className="customer-modal__close"
          aria-label="Close dialog"
          onClick={onClose}
        >
          <FiX aria-hidden="true" />
        </button>
        <span className={`customer-modal__icon customer-modal__icon--${intent}`}>
          <IntentIcon aria-hidden="true" />
        </span>
        <h2 id="customer-modal-title">{title}</h2>
        <p>{message}</p>
        <div className="customer-modal__actions">
          <button type="button" className="customer-modal__cancel" onClick={onClose}>
            Go back
          </button>
          <button
            type="button"
            className={`customer-modal__confirm customer-modal__confirm--${intent}`}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </section>
    </div>
  );
};

export const AddressModal = ({ isOpen, onClose, address }) => {
  if (!isOpen) return null;

  return (
    <div className="customer-modal customer-modal--address">
      <button
        type="button"
        className="customer-modal__backdrop"
        aria-label="Close address form"
        onClick={onClose}
      />
      <section
        className="customer-modal__dialog customer-address-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="address-modal-title"
      >
        <header className="customer-address-modal__header">
          <div>
            <p>Delivery details</p>
            <h2 id="address-modal-title">
              {address ? "Edit address" : "Add address"}
            </h2>
          </div>
          <button type="button" aria-label="Close address form" onClick={onClose}>
            <FiX aria-hidden="true" />
          </button>
        </header>
        <div className="customer-address-modal__fields">
          <label>
            Full name
            <input type="text" placeholder="Your name" defaultValue={address?.name} />
          </label>
          <label>
            Phone number
            <input
              type="tel"
              placeholder="+91 00000 00000"
              defaultValue={address?.phone}
            />
          </label>
          <label className="customer-address-modal__wide">
            Street address
            <input
              type="text"
              placeholder="House, street and area"
              defaultValue={address?.address}
            />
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
        <button
          type="button"
          className="customer-address-modal__save"
          onClick={onClose}
        >
          <FiPlus aria-hidden="true" />
          {address ? "Save changes" : "Save address"}
        </button>
      </section>
    </div>
  );
};
