import { FiArrowRight, FiHeart } from "react-icons/fi";
import "./Wishlist_Empty_State.css";

const WishlistEmptyState = () => (
  <section className="wishlist-empty">
    <div className="wishlist-empty__icon" aria-hidden="true">
      <FiHeart />
    </div>
    <h2>Your wishlist is waiting</h2>
    <p>
      Save the groceries you love and they’ll be right here when you need them.
    </p>
    <button type="button" className="wishlist-empty__continue">
      Continue Shopping
      <FiArrowRight aria-hidden="true" />
    </button>
  </section>
);

export default WishlistEmptyState;
