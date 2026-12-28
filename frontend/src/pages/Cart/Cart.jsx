import { useEffect } from "react";
import { FiMinus, FiPlus, FiShoppingBag, FiTrash2, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import { EmptyState } from "../../components/Customer_UI/Customer_UI";
import "./Cart.css";
import { useCart } from "../../contexts/useCart";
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
}) => {


  const {
    items,
    removeFromCart,
    changeQuantity,
    cartQuote,
    quoteError,
    quoteLoading,
    onRetry,
  } = useCart();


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

  let quoteMatchesItems = true;
  const quotedItems = cartQuote?.items ?? [];

  if (quotedItems.length !== items.length) {
    quoteMatchesItems = false;
  } else {
    for (let i = 0; i < items.length; i++) {
      let quotedProductId = String(quotedItems[i].product_id);
      let cartProductId = String(items[i].id);

      if (quotedProductId !== cartProductId) {
        quoteMatchesItems = false;
        break;
      }

      if (quotedItems[i].quantity !== items[i].quantity) {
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
                          changeQuantity(item.id, -1);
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
                        changeQuantity(item.id, 1);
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
                  onClick={() => removeFromCart(item.id)}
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
                {quoteLoading && (
                  <div
                    className="cart-drawer__loading"
                    role="status"
                    aria-live="polite"
                  >
                    <span className="cart-drawer__spinner" aria-hidden="true" />
                    <span>Calculating total...</span>
                  </div>
                )}
                <div>
                  <span>Item total</span>
                  {quoteLoading ? (
                    <span className="cart-drawer__skeleton" aria-hidden="true" />
                  ) : (
                    <span>₹{cartQuote.subtotal}</span>
                  )}
                </div>
                <div>
                  <span>Delivery charge</span>
                  {quoteLoading ? (
                    <span className="cart-drawer__skeleton" aria-hidden="true" />
                  ) : (
                    <span>₹{cartQuote.delivery_charge}</span>
                  )}
                </div>
                <div>
                  <span>Handling charge</span>
                  {quoteLoading ? (
                    <span className="cart-drawer__skeleton" aria-hidden="true" />
                  ) : (
                    <span>₹{cartQuote.handling_charge}</span>
                  )}
                </div>
                <div className="cart-drawer__total">
                  <strong>Final total</strong>
                  {quoteLoading ? (
                    <span className="cart-drawer__skeleton cart-drawer__skeleton--total" aria-hidden="true" />
                  ) : (
                    <strong>₹{cartQuote.total}</strong>
                  )}
                </div>
              </div>
              <Link
                to="/checkout"
                className="cart-drawer__buy"
                aria-disabled={
                  quoteLoading || !quoteMatchesItems || Boolean(quoteError)
                }
                onClick={(event) => {
                  if (quoteLoading || !quoteMatchesItems || quoteError) {
                    event.preventDefault();
                    return;
                  }
                  onProceedToCheckout();
                }}
              >
                <span>Proceed to Checkout</span>
                {quoteLoading ? (
                  <span className="cart-drawer__skeleton cart-drawer__skeleton--button" aria-hidden="true" />
                ) : (
                  <strong>₹{cartQuote.total}</strong>
                )}
              </Link>
              {quoteError && (
                <div className="cart-drawer__error" role="alert">
                  <p>{quoteError}</p>
                  {onRetry && (
                    <button type="button" onClick={onRetry}>
                      Try again
                    </button>
                  )}
                </div>
              )}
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
