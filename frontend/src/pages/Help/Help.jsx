import { Link } from "react-router-dom";
import {
  EmptyState,
  LoadingSkeleton,
  OutOfStockCard,
  ToastSnackbar,
} from "../../components/Customer_UI/Customer_UI";
import "./Help.css";

const previewOutOfStockProduct = {
  id: "seasonal-strawberries",
  name: "Seasonal Strawberries",
  category: "Fruits & Vegetables",
  stockStatus: "Out of stock",
  image:
    "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=500&q=80",
  price: "₹99",
};

const Help = () => (
  <section className="help-page">
    <header className="help-page__header">
      <p>Subh-Mart support</p>
      <h1>How can we help?</h1>
      <span>Find quick answers or reach our team for a little extra help.</span>
      <div>
        <Link to="/orders">Track an order</Link>
        <Link to="/contact">Contact support</Link>
      </div>
    </header>

    <section className="help-page__faq" aria-labelledby="help-faq-title">
      <h2 id="help-faq-title">Frequently asked questions</h2>
      <details>
        <summary>How do I browse products by category?</summary>
        <p>
          Open <Link to="/categories">Shop by Category</Link> or use the
          Categories menu in the navigation.
        </p>
      </details>
      <details>
        <summary>Where can I see my order status?</summary>
        <p>
          Visit <Link to="/orders">My Orders</Link> and choose View Details to
          see a static order timeline.
        </p>
      </details>
      <details id="delivery-info">
        <summary>How does delivery work?</summary>
        <p>
          Delivery slots and charges shown in checkout are preview content.
          Choose a slot in <Link to="/checkout">Checkout</Link> to review the
          layout.
        </p>
      </details>
      <details id="returns">
        <summary>How do returns and refunds work?</summary>
        <p>
          Returns and refunds are not connected in this frontend preview. For
          assistance, visit <Link to="/contact">Contact Us</Link>.
        </p>
      </details>
      <details>
        <summary>How do I manage my saved addresses?</summary>
        <p>
          Open <Link to="/account">My Account</Link>, then choose Addresses.
          The form is visual-only and does not save changes.
        </p>
      </details>
      <details>
        <summary>Where can I read the store policies?</summary>
        <p>
          Read our <Link to="/privacy">Privacy Policy</Link> and{" "}
          <Link to="/terms">Terms &amp; Conditions</Link>.
        </p>
      </details>
    </section>

    <details className="help-page__ui-preview">
      <summary>Preview shared loading, stock and notification states</summary>
      <div className="help-page__preview-content">
        <h2>Empty page states</h2>
        <div className="help-page__empty-grid">
          <EmptyState type="cart" actionLabel="Browse Categories" actionTo="/categories" />
          <EmptyState type="wishlist" actionLabel="Continue Shopping" actionTo="/categories" />
          <EmptyState type="search" actionLabel="Browse Categories" actionTo="/categories" />
          <EmptyState type="orders" actionLabel="Start Shopping" actionTo="/categories" />
          <EmptyState type="address" actionLabel="Manage Addresses" actionTo="/account" />
        </div>
        <h2>Loading product cards</h2>
        <LoadingSkeleton variant="card" count={3} />
        <h2>Loading product details</h2>
        <LoadingSkeleton variant="product-detail" />
        <h2>Loading checkout</h2>
        <LoadingSkeleton variant="checkout" count={2} />
        <h2>Loading orders</h2>
        <LoadingSkeleton variant="orders" count={2} />
        <h2>Unavailable product</h2>
        <div className="help-page__out-of-stock">
          <OutOfStockCard product={previewOutOfStockProduct} />
        </div>
        <h2>Notification styles</h2>
        <div className="help-page__toast-grid">
          <ToastSnackbar
            inline
            type="success"
            message="Your preview was completed."
          />
          <ToastSnackbar
            inline
            type="error"
            message="This is an example error notice."
          />
          <ToastSnackbar
            inline
            type="warning"
            message="This is an example warning notice."
          />
          <ToastSnackbar
            inline
            type="info"
            message="This is an example information notice."
          />
        </div>
      </div>
    </details>
  </section>
);

export default Help