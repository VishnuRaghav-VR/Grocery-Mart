import { FiCheckCircle, FiHeart, FiShoppingCart } from "react-icons/fi";
import { Link } from "react-router-dom";
import Cart_Quantity_Control from "../Cart_Quantity_Control/Cart_Quantity_Control";
import "./Wishlist_Card.css";

/*
 * Props:
 * - product: Wishlist.jsx updatedProducts map
 * - onRemove: Wishlist.jsx inline callback that opens the confirmation modal
 */
const WishlistCard = ({ product, onRemove }) => (
  <article className="wishlist-card">
    <div className="wishlist-card__image">
      <Link to={`/product/${product.id}`} state={{ product }}>
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>
      <span className="wishlist-card__discount">{product.discount}</span>
      <button
        type="button"
        className="wishlist-card__remove"
        aria-label={`Remove ${product.name} from wishlist`}
        onClick={onRemove}
      >
        <FiHeart aria-hidden="true" />
      </button>
    </div>

    <div className="wishlist-card__content">
      <Link
        className="wishlist-card__product-link"
        to={`/product/${product.id}`}
        state={{ product }}
      >
        <p className="wishlist-card__category">{product.category}</p>
        <h2>{product.name}</h2>
        <div className="wishlist-card__price">
          <strong>{product.price}</strong>
          <del>{product.originalPrice}</del>
        </div>
        <p className="wishlist-card__stock">
          <FiCheckCircle aria-hidden="true" />
          {product.stockStatus}
        </p>
      </Link>
      <Cart_Quantity_Control
        product={product}
        buttonClassName="wishlist-card__add"
        controlClassName="cart-quantity-control--full"
      >
        <FiShoppingCart aria-hidden="true" />
        Add to Cart
      </Cart_Quantity_Control>
    </div>
  </article>
);

export default WishlistCard;
