import { useState } from "react";
import { FiHeart } from "react-icons/fi";
import WishlistCard from "../../components/Wishlist_Card/Wishlist_Card";
import {
  ConfirmationModal,
  EmptyState,
  OutOfStockCard,
} from "../../components/Customer_UI/Customer_UI";
import "./Wishlist.css";

const previewWishlist = [
  {
    id: 0,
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
    id: 1,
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
    id: 2,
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
    id: 3,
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

const Wishlist = ({ products = previewWishlist, onOpenCart }) => {
  const [isRemoveDialogOpen, setIsRemoveDialogOpen] = useState(false);
  const [pendingRemovalId, setPendingRemovalId] = useState(null);
  const [updatedProducts, setUpdatedProducts] = useState(products);
  const [addedToCart, setAddedToCart] = useState("");

  const removeProduct = (productId) => {
    setUpdatedProducts((prevProducts) =>
      prevProducts.filter((product) => product.id !== productId)
    );
  };

  const handleAddToCart = (product) => {
    setAddedToCart(product);
    console.log(`Added ${product.name} to cart`);
    onOpenCart();
  }

  return (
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
          {updatedProducts.length} {updatedProducts.length === 1 ? "item" : "items"}
        </span>
      </header>

      {updatedProducts.length > 0 ? (
        <div className="wishlist-page__grid">
          {updatedProducts.map((product) =>
            product.stockStatus === "Out of stock" ? (
              <OutOfStockCard key={product.id} product={product} />
            ) : (
              <WishlistCard
                key={product.id}
                product={product}
                onAddToCart={(product) => {
                  handleAddToCart(product);
                  onOpenCart()
                }}
                onRemove={() => {
                  setPendingRemovalId(product.id);
                  setIsRemoveDialogOpen(true);
                }}
              />
            ),
          )}
        </div>
      ) : (
        <EmptyState
          type="wishlist"
          actionLabel="Continue Shopping"
          actionTo="/categories"
        />
      )}
      <ConfirmationModal
        isOpen={isRemoveDialogOpen}
        title="Remove from wishlist?"
        message="This is a preview confirmation. Your saved items will not change."
        confirmLabel="Remove item"
        onClose={() => setIsRemoveDialogOpen(false)}
        onConfirm={() => {
          setIsRemoveDialogOpen(false);
          removeProduct(pendingRemovalId);
        }}
      />
    </section>
  );
};

export default Wishlist;
