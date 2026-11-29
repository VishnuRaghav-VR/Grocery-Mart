import { useEffect, useState, useMemo } from "react";
import { FiMinus, FiPlus, FiShoppingBag, FiTrash2, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import { EmptyState } from "../../components/Customer_UI/Customer_UI";
import "./Cart.css";

const previewItems = [
  {
    id: 0,
    name: "Full Cream Milk",
    size: "500 ml",
    price: 38,
    quantity: 2,
    image:
      "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=160&q=80",
  },
  {
    id: 1,
    name: "Fresh Red Apples",
    size: "4 pcs",
    price: 120,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=160&q=80",
  },
  {
    id: 2,
    name: "Whole Wheat Bread",
    size: "400 g",
    price: 45,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=160&q=80",
  },
];

const previewSummary = {
  itemTotal: 0,
  deliveryCharge: 0,
  handlingCharge: 0,
};

const Cart = ({
  isOpen,
  onClose,
  onProceedToCheckout,
  items = previewItems,
  summary = previewSummary,
}) => {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const [updatedItems, setUpdatedItems] = useState(items);

  const removeItem = (itemId) => {
    // Implement the logic to remove the item from the cart
    const newItems = updatedItems.filter((item) => item.id !== itemId);
    setUpdatedItems(newItems);
  };

  const itemTotal = useMemo(() => {
    return updatedItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
  }, [updatedItems]);
  const deliveryCharge = useMemo(() => {
    return updatedItems.length > 0 ? 50 : 0; // Example: flat delivery charge of 50 if there are items in the cart
  }, [updatedItems]);
  const handlingCharge = useMemo(() => {
    return updatedItems.length > 0 ? 20 : 0; // Example: flat handling charge of 20 if there are items in the cart
  }, [updatedItems]);
  const finalTotal = useMemo(() => {
    return (
      itemTotal + deliveryCharge + handlingCharge
    );
  }, [itemTotal, deliveryCharge, handlingCharge]);

  return (
    <div className={`cart-drawer${isOpen ? " cart-drawer--open" : ""}`}>
      <button
        type="button"
        className="cart-drawer__backdrop"
        aria-label="Close cart"
        tabIndex={isOpen ? 0 : -1}
        onClick={onClose}
      />
      <aside
        className="cart-drawer__panel"
        role="dialog"
        aria-modal={isOpen}
        aria-hidden={!isOpen}
        aria-labelledby="cart-drawer-title"
        inert={!isOpen}
      >
        <header className="cart-drawer__header">
          <div>
            <h2 id="cart-drawer-title">Your Cart</h2>
            <p>Fresh picks, ready for you</p>
          </div>
          <button
            type="button"
            className="cart-drawer__close"
            aria-label="Close cart"
            onClick={onClose}
          >
            <FiX aria-hidden="true" />
          </button>
        </header>

        <div className="cart-drawer__items">
          {updatedItems.length > 0 ? (
            updatedItems.map((item) => (
              <article className="cart-item" key={item.id}>
                <img
                  className="cart-item__image"
                  src={item.image}
                  alt={item.name}
                />
                <div className="cart-item__details">
                  <h3>{item.name}</h3>
                  <p className="cart-item__size">{item.size}</p>
                  <strong className="cart-item__price">{item.price}</strong>
                  <div
                    className="cart-item__quantity"
                    aria-label={`Quantity: ${item.quantity}`}
                  >
                    <button
                      type="button"
                      aria-label={`Decrease ${item.name}`}
                      onClick={() => {
                        if (item.quantity > 1) {
                          const newItems = updatedItems.map((cartItem) => {
                            if (cartItem.id === item.id) {
                              return {
                                ...cartItem,
                                quantity: cartItem.quantity - 1,
                              };
                            }
                            return cartItem;
                          });
                          setUpdatedItems(newItems);
                        }
                      }}
                    >
                      <FiMinus aria-hidden="true" />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      aria-label={`Increase ${item.name}`}
                      onClick={() => {
                        const newItems = updatedItems.map((cartItem) => {
                          if (cartItem.id === item.id) {
                            return {
                              ...cartItem,
                              quantity: cartItem.quantity + 1,
                            };
                          }
                          return cartItem;
                        });
                        setUpdatedItems(newItems);
                      }}
                    >
                      <FiPlus aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  className="cart-item__remove"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => removeItem(item.id)}
                >
                  <FiTrash2 aria-hidden="true" />
                </button>
              </article>
            ))
          ) : (
            <EmptyState
              type="cart"
              actionLabel="Browse Categories"
              actionTo="/categories"
            />
          )}
        </div>

        <footer className="cart-drawer__footer">
          {updatedItems.length > 0 && (
            <>
              <div className="cart-drawer__summary">
                <div>
                  <span>Item total</span>
                  <span>{"₹" + itemTotal}</span>
                </div>
                <div>
                  <span>Delivery charge</span>
                  <span>{"₹" + deliveryCharge}</span>
                </div>
                <div>
                  <span>Handling charge</span>
                  <span>{"₹" + handlingCharge}</span>
                </div>
                <div className="cart-drawer__total">
                  <strong>Final total</strong>
                  <strong>{"₹" + finalTotal}</strong>
                </div>
              </div>
              <Link
                to="/checkout"
                className="cart-drawer__buy"
                onClick={onProceedToCheckout}
              >
                <span>Proceed to Checkout</span>
                <span>{"₹" + finalTotal}</span>
              </Link>
            </>
          )}
          <p className="cart-drawer__preview-note">
            <FiShoppingBag aria-hidden="true" />
            Cart preview only
          </p>
        </footer>
      </aside>
    </div>
  );
};

export default Cart;
