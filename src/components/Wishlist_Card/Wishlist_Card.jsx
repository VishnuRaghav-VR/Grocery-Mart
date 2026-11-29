import { FiCheckCircle, FiHeart, FiShoppingCart } from "react-icons/fi";
import { Link } from "react-router-dom";
import "./Wishlist_Card.css";

const WishlistCard = ({ product, onAddToCart, onRemove }) => (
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
      <button
        type="button"
        className="wishlist-card__add"
        onClick={() => onAddToCart(product)}
      >
        <FiShoppingCart aria-hidden="true" />
        Add to Cart
      </button>
    </div>
  </article>
);

export default WishlistCard;
