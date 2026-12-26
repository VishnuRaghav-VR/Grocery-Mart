import { useEffect, useState } from "react";
import { FiMinus, FiPlus, FiShoppingBag, FiTrash2, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import { EmptyState } from "../../components/Customer_UI/Customer_UI";
import "./Cart.css";
import { getCartQuote } from "../../api/cart_quote";
/*
 * Props:
 * - isOpen: App state (isCartOpen)
 * - onClose: App callback (closeCart)
 * - onProceedToCheckout: App inline callback that closes the drawer
 * - items: CartContext via useCart()
 * - onRemoveItem: CartContext.removeFromCart
 * - onChangeQuantity: CartContext.changeQuantity
 */
const Cart = ({
  isOpen,
  onClose,
  onProceedToCheckout,
  items,
  onRemoveItem,
  onChangeQuantity,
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

  // const itemTotal = useMemo(() => {
  //   const total = items.reduce(
  //     (sum, item) => sum + item.priceAmount * item.quantity,
  //     0,
  //   );
  //   return Number(total.toFixed(2));
  // }, [items]);

  // const deliveryCharge = useMemo(() => {
  //   return items.length > 0 ? 50 : 0; // Example: flat delivery charge of 50 if there are items in the cart
  // }, [items]);
  // const handlingCharge = useMemo(() => {
  //   return items.length > 0 ? 20 : 0; // Example: flat handling charge of 20 if there are items in the cart
  // }, [items]);
  // const finalTotal = useMemo(() => {
  //   return (
  //     itemTotal + deliveryCharge + handlingCharge
  //   );
  // }, [itemTotal, deliveryCharge, handlingCharge]);

  const [cartQuote, setCartQuote] = useState({
    items: [],
    subtotal: 0,
    delivery_charge: 0,
    handling_charge: 0,
    total: 0,
  });
  const [quoteError, setQuoteError] = useState("");

  useEffect(() => {
    // Step 1: Check karo cart empty toh nahi hai
    if (items.length === 0) {
      return;
    }

    // Step 2: Request ka status
    let requestIsActive = true;

    // Step 3: Backend se cart quote mangwao
    getCartQuote(items)
      .then((quote) => {
        // Step 4: Check karo request abhi active hai ya nahi
        if (requestIsActive === true) {
          // Latest quote save karo
          setCartQuote(quote);

          // Error clear karo
          setQuoteError("");
        }
      })
      .catch((error) => {
        // Purani request ka error ignore karo
        if (requestIsActive === false) {
          return;
        }

        // Error console mein dikhao
        console.error("Could not load the cart quote.", error);

        // User ko error message dikhao
        setQuoteError("Could not update your cart total. Please try again.");
      });

    // Step 5: Cleanup
    return () => {
      requestIsActive = false;
    };
  }, [items]);

  let quoteMatchesItems = true;

  if (cartQuote.items.length !== items.length) {
    quoteMatchesItems = false;
  } else {
    for (let i = 0; i < items.length; i++) {
      let quotedProductId = String(cartQuote.items[i].product_id);
      let cartProductId = String(items[i].id);

      if (quotedProductId !== cartProductId) {
        quoteMatchesItems = false;
        break;
      }

      if (cartQuote.items[i].quantity !== items[i].quantity) {
        quoteMatchesItems = false;
        break;
      }
    }
  }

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
        {/* Drawer title and close action */}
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

        {/* Cart line items, or the empty-cart prompt */}
        <div className="cart-drawer__items">
          {items.length > 0 ? (
            items.map((item) => (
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
                          onChangeQuantity(item.id, -1);
                        }
                      }}
                    >
                      <FiMinus aria-hidden="true" />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      disabled={item.quantity >= item.stock}
                      type="button"
                      aria-label={`Increase ${item.name}`}
                      onClick={() => {
                        onChangeQuantity(item.id, 1);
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
                  onClick={() => onRemoveItem(item.id)}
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

        {/* Charges and checkout action */}
        <footer className="cart-drawer__footer">
          {items.length > 0 && (
            <>
              <div className="cart-drawer__summary">
                <div>
                  <span>Item total</span>
                  <span>₹{cartQuote.subtotal}</span>
                </div>
                <div>
                  <span>Delivery charge</span>
                  <span>₹{cartQuote.delivery_charge}</span>
                </div>
                <div>
                  <span>Handling charge</span>
                  <span>₹{cartQuote.handling_charge}</span>
                </div>
                <div className="cart-drawer__total">
                  <strong>Final total</strong>
                  <strong>₹{cartQuote.total}</strong>
                </div>
              </div>
              <Link
                to="/checkout"
                state={{ cartQuote }}
                className="cart-drawer__buy"
                aria-disabled={!quoteMatchesItems || Boolean(quoteError)}
                onClick={(event) => {
                  if (!quoteMatchesItems || quoteError) {
                    event.preventDefault();
                    return;
                  }
                  onProceedToCheckout();
                }}
              >
                <span>Proceed to Checkout</span>
                <strong>₹{cartQuote.total}</strong>
              </Link>
              {quoteError && <p role="alert">{quoteError}</p>}
            </>
          )}
          <p className="cart-drawer__preview-note">
            <FiShoppingBag aria-hidden="true" />
            Cart saved on this device
          </p>
        </footer>
      </aside>
    </div>
  );
};

export default Cart;
