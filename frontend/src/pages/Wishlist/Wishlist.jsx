import { useState } from "react";
import { FiHeart } from "react-icons/fi";
import WishlistCard from "../../components/Wishlist_Card/Wishlist_Card";
import {
  ConfirmationModal,
  EmptyState,
  OutOfStockCard,
} from "../../components/Customer_UI/Customer_UI";
import "./Wishlist.css";

// products prop comes from App route usage, with an empty [] fallback.
const Wishlist = ({ products = [] }) => {
  const [isRemoveDialogOpen, setIsRemoveDialogOpen] = useState(false);
  const [pendingRemovalId, setPendingRemovalId] = useState(null);
  const [updatedProducts, setUpdatedProducts] = useState(products);

  const removeProduct = (productId) => {
    setUpdatedProducts((prevProducts) =>
      prevProducts.filter((product) => product.id !== productId)
    );
  };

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
