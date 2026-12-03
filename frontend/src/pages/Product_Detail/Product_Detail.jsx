import {
  FiCheckCircle,
  FiChevronRight,
  FiClock,
  FiHeart,
  FiMapPin,
  FiMinus,
  FiPlus,
  FiShield,
  FiTruck,
} from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { Link, useLocation, useParams } from "react-router-dom";
import { LoadingSkeleton } from "../../components/Customer_UI/Customer_UI";
import Not_Found from "../Not_Found/Not_Found";
import {
  bestDeals,
  categoryPathFor,
  productSections,
} from "../../data/data";
import { useCart } from "../../contexts/useCart";
import "./Product_Detail.css";

const previewProduct = {
  id: "milk-full-cream",
  name: "Full Cream Milk",
  category: "Dairy, Bread & Eggs",
  size: "500 ml",
  price: "₹38",
  originalPrice: "₹48",
  discount: "21% OFF",
  rating: "4.8",
  reviewCount: "128 reviews",
  stockStatus: "In stock",
  deliveryTime: "Delivery in 20 minutes",
  images: [
    "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1571212515416-fef01fc43637?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=500&q=80",
  ],
  description:
    "Rich, creamy milk sourced from quality dairy farms. Enjoy it chilled, add it to your morning tea, or use it in your favourite recipes.",
  ingredients: ["Pasteurised toned milk", "Milk solids"],
  nutrition: [
    ["Energy", "62 kcal"],
    ["Protein", "3.2 g"],
    ["Total fat", "3.5 g"],
    ["Calcium", "120 mg"],
  ],
};

const relatedProducts = productSections
  .flatMap((section) =>
    section.products.map((product) => ({ ...product, category: section.title })),
  )
  .filter((product) => product.id !== previewProduct.id)
  .slice(0, 4);

const Product_Detail = ({
  product: productProp,
  products = relatedProducts,
  isLoading = false,
}) => {
  const { addToCart } = useCart();
  const location = useLocation();
  const { productId } = useParams();
  const routeProduct = [
    ...productSections.flatMap((section) =>
      section.products.map((item) => ({ ...item, category: section.title })),
    ),
    ...bestDeals.map((item) => ({ ...item, category: "Best Deals" })),
  ].find((item) => String(item.id) === productId);
  const selectedProduct = productProp || location.state?.product || routeProduct;

  if (!productProp && !location.state?.product && !routeProduct && !isLoading) {
    return <Not_Found />;
  }

  const product = selectedProduct
    ? {
        ...previewProduct,
        ...selectedProduct,
        category: selectedProduct.category || previewProduct.category,
        size: selectedProduct.size || "",
        originalPrice:
          selectedProduct.originalPrice ||
          selectedProduct.oldPrice ||
          selectedProduct.price ||
          previewProduct.originalPrice,
        discount:
          selectedProduct.discount ||
          (selectedProduct.offer
            ? `${selectedProduct.offer} OFF`
            : ""),
        description:
          selectedProduct.description ||
          "A quality grocery pick, carefully selected for your everyday needs.",
        images:
          selectedProduct.images ||
          [selectedProduct.image || previewProduct.images[0]],
      }
    : previewProduct;
  const isUnavailable = product.stockStatus
    .toLowerCase()
    .includes("out of stock");

  if (isLoading) return <LoadingSkeleton variant="product-detail" />;

  return (
    <div className="product-detail">
    <nav className="product-detail__breadcrumb" aria-label="Breadcrumb">
      <ol>
      <li><Link to="/">Home</Link></li>
      <li aria-hidden="true"><FiChevronRight /></li>
      <li>
        <Link to={categoryPathFor(product.category)}>{product.category}</Link>
      </li>
      <li aria-hidden="true"><FiChevronRight /></li>
        <li aria-current="page">{product.name}</li>
      </ol>
    </nav>

    <section className="product-detail__overview">
      <div className="product-detail__gallery">
        <div className="product-detail__main-image">
          {product.discount && (
            <span className="product-detail__discount">{product.discount}</span>
          )}
          <img src={product.images[0]} alt={product.name} />
        </div>
        <div className="product-detail__thumbnails" aria-label="Product images">
          {product.images.map((image, index) => (
            <button
              type="button"
              className={`product-detail__thumbnail${index === 0 ? " is-active" : ""}`}
              aria-label={`Product image ${index + 1}`}
              key={`${image}-${index}`}
            >
              <img src={image} alt="" />
            </button>
          ))}
        </div>
      </div>

      <div className="product-detail__info">
        <p className="product-detail__category">{product.category}</p>
        <h1>{product.name}</h1>
        {product.size && (
          <p className="product-detail__size">{product.size}</p>
        )}
        <div className="product-detail__rating">
          <span className="product-detail__rating-score">
            <FaStar aria-hidden="true" />
            {product.rating}
          </span>
          <span>{product.reviewCount}</span>
        </div>

        <div className="product-detail__price">
          <strong>{product.price}</strong>
          {product.originalPrice !== product.price && (
            <del>{product.originalPrice}</del>
          )}
          {product.discount && <span>{product.discount}</span>}
        </div>
        <p className="product-detail__tax-note">Inclusive of all taxes</p>

        <div className="product-detail__availability">
          <p>
            <FiCheckCircle aria-hidden="true" />
            {product.stockStatus}
          </p>
          <p>
            <FiClock aria-hidden="true" />
            {product.deliveryTime}
          </p>
          <p>
            <FiMapPin aria-hidden="true" />
            Delivering to <strong>your location</strong>
          </p>
        </div>

        <div className="product-detail__purchase">
          <div className="product-detail__quantity" aria-label="Quantity">
            <button type="button" aria-label="Decrease quantity">
              <FiMinus aria-hidden="true" />
            </button>
            <span>1</span>
            <button type="button" aria-label="Increase quantity">
              <FiPlus aria-hidden="true" />
            </button>
          </div>
          {isUnavailable ? (
            <button type="button" className="product-detail__add" disabled>
              Out of Stock
            </button>
          ) : (
            <>
              <button
                type="button"
                className="product-detail__add"
                onClick={() => addToCart(product)}
              >
                <FiTruck aria-hidden="true" />
                Add to Cart
              </button>
              <Link to="/checkout" className="product-detail__buy">
                Buy Now
              </Link>
            </>
          )}
          <Link
            to="/wishlist"
            className="product-detail__wishlist"
            aria-label="Add to wishlist"
          >
            <FiHeart aria-hidden="true" />
          </Link>
        </div>

        <div className="product-detail__assurance">
          <FiShield aria-hidden="true" />
          <span>Quality checked and carefully packed</span>
        </div>
      </div>
    </section>

    <section className="product-detail__description">
      <h2>About this product</h2>
      <p>{product.description}</p>
    </section>

    <section className="product-detail__specifications">
      <div className="product-detail__tabs" aria-label="Product information sections">
        <span className="is-active">Product details</span>
        <span>Ingredients</span>
        <span>Nutrition</span>
      </div>
      <div className="product-detail__tab-content">
        <section>
          <h3>Product details</h3>
          <dl>
            <div>
              <dt>Category</dt>
              <dd>{product.category}</dd>
            </div>
            {product.size && (
              <div>
                <dt>Pack size</dt>
                <dd>{product.size}</dd>
              </div>
            )}
            <div>
              <dt>Storage</dt>
              <dd>Keep refrigerated</dd>
            </div>
          </dl>
        </section>
        <section>
          <h3>Ingredients</h3>
          <ul className="product-detail__ingredients">
            {product.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
        </section>
        <section>
          <h3>Nutrition facts</h3>
          <dl>
            {product.nutrition.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </section>

    <section className="product-detail__related">
      <div className="product-detail__related-heading">
        <div>
          <p>You may also like</p>
          <h2>Related products</h2>
        </div>
        <span>Fresh picks for you</span>
      </div>
      <div className="product-detail__related-grid">
        {products.map((relatedProduct) => (
          <Link
            className="product-detail__related-link"
            to={`/product/${relatedProduct.id}`}
            state={{ product: relatedProduct }}
            key={relatedProduct.id}
          >
            <article className="product-detail__related-card">
              <div className="product-detail__related-image">
                <img src={relatedProduct.image} alt={relatedProduct.name} />
              </div>
              <p>{relatedProduct.size}</p>
              <h3>{relatedProduct.name}</h3>
              <strong>{relatedProduct.price}</strong>
            </article>
          </Link>
        ))}
      </div>
    </section>
    </div>
  );
};

export default Product_Detail;
