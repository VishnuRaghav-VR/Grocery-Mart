import { FiMinus, FiPlus } from "react-icons/fi";
import { useCart } from "../../contexts/useCart";
import "./Cart_Quantity_Control.css";

/*
 * Props:
 * - product: parent product card or route page
 * - buttonClassName/controlClassName: parent CSS class customization
 * - children: parent button content
 * Cart state/actions come from CartContext via useCart().
 */
const Cart_Quantity_Control = ({
  product,
  buttonClassName = "",
  controlClassName = "",
  children = "Add",
}) => {
  const { items, addToCart, removeFromCart, changeQuantity } = useCart();
  const cartItem = items.find((item) => String(item.id) === String(product.id));
  const stockQuantity = Number(product.stock);
  const isOutOfStock =
    product.stock !== undefined &&
    product.stock !== null &&
    Number.isFinite(stockQuantity) &&
    stockQuantity < 1;

  if (!cartItem) {
    return (
      <button
        type="button"
        className={buttonClassName}
        aria-label={`Add ${product.name} to cart`}
        disabled={isOutOfStock}
        onClick={() => addToCart(product)}
      >
        {children}
      </button>
    );
  }

  const decreaseQuantity = () => {
    if (cartItem.quantity === 1) {
      removeFromCart(cartItem.id);
      return;
    }

    changeQuantity(cartItem.id, -1);
  };

  return (
    <div
      className={`cart-quantity-control ${controlClassName}`}
      role="group"
      aria-label={`${product.name} quantity`}
    >
      <button
        type="button"
        className="cart-quantity-control__button"
        aria-label={`Decrease ${product.name} quantity`}
        onClick={decreaseQuantity}
      >
        <FiMinus aria-hidden="true" />
      </button>
      <span className="cart-quantity-control__count" aria-live="polite">
        {cartItem.quantity}
      </span>
      <button
        disabled={cartItem.quantity >= product.stock}
        type="button"
        className="cart-quantity-control__button"
        aria-label={`Increase ${product.name} quantity`}
        onClick={() => changeQuantity(cartItem.id, 1)}
      >
        <FiPlus aria-hidden="true" />
      </button>
    </div>
  );
};

export default Cart_Quantity_Control;
