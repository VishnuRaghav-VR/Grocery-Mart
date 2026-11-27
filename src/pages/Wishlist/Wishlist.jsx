import { FiHeart } from "react-icons/fi";
import WishlistCard from "../../components/Wishlist_Card/Wishlist_Card";
import WishlistEmptyState from "../../components/Wishlist_Empty_State/Wishlist_Empty_State";
import "./Wishlist.css";

const previewWishlist = [
  {
    id: "milk-cow",
    name: "Fresh Cow Milk",
    category: "Dairy, Bread & Eggs",
    image:
      "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=600&q=80",
    price: "₹43",
    originalPrice: "₹50",
    discount: "14% OFF",
    stockStatus: "In stock",
  },
  {
    id: "fruit-red-apples",
    name: "Red Apples",
    category: "Fruits & Vegetables",
    image:
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80",
    price: "₹120",
    originalPrice: "₹150",
    discount: "20% OFF",
    stockStatus: "In stock",
  },
  {
    id: "fruit-bananas",
    name: "Fresh Bananas",
    category: "Fruits & Vegetables",
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80",
    price: "₹45",
    originalPrice: "₹55",
    discount: "18% OFF",
    stockStatus: "In stock",
  },
  {
    id: "vegetable-tomatoes",
    name: "Farm Tomatoes",
    category: "Fruits & Vegetables",
    image:
      "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=600&q=80",
    price: "₹32",
    originalPrice: "₹40",
    discount: "20% OFF",
    stockStatus: "Only a few left",
  },
];

const Wishlist = ({ products = previewWishlist }) => (
  <section className="wishlist-page" aria-label="My Wishlist">
    <header className="wishlist-page__header">
      <div className="wishlist-page__title">
        <span className="wishlist-page__title-icon" aria-hidden="true">
          <FiHeart />
        </span>
        <div>
          <p>Your saved favourites</p>
          <h1>My Wishlist</h1>
        </div>
      </div>
      <span className="wishlist-page__count">
        {products.length} {products.length === 1 ? "item" : "items"}
      </span>
    </header>

    {products.length > 0 ? (
      <div className="wishlist-page__grid">
        {products.map((product) => (
          <WishlistCard key={product.id} product={product} />
        ))}
      </div>
    ) : (
      <WishlistEmptyState />
    )}
  </section>
);

export default Wishlist;
