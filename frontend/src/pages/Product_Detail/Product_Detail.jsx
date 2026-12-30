import { useEffect, useState } from "react";
import { FiCheckCircle, FiChevronRight, FiHeart } from "react-icons/fi";
import { Link, useLocation, useParams } from "react-router-dom";
import Cart_Quantity_Control from "../../components/Cart_Quantity_Control/Cart_Quantity_Control";
import { LoadingSkeleton } from "../../components/Customer_UI/Customer_UI";
import Not_Found from "../Not_Found/Not_Found";
import { getproducts } from "../../api/products";
import { categoryPathFor } from "../../data/Data.js";
import "./Product_Detail.css";
import { useCart } from "../../contexts/useCart";

const Product_Detail = ({
  product: productProp,
  products = [],
  isLoading = false,
}) => {
  const location = useLocation();
  const { productId } = useParams();
  const [apiProducts, setApiProducts] = useState(null);
  const { addToCart, items } = useCart();

  useEffect(() => {
    let isActive = true;

    getproducts()
      .then((products) => {
        if (isActive) setApiProducts(products);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        if (isActive) setApiProducts([]);
      });

      return () => {
        isActive = false;
      };
    }, []);
    const routeProduct = (apiProducts || []).find(
      (item) => String(item.id) === productId,
    );
    const selectedProduct =
    productProp || location.state?.product || routeProduct;

  if (!productProp && !location.state?.product && !routeProduct) {
    if (isLoading || apiProducts === null) {
      return <LoadingSkeleton variant="product-detail" />;
    }

    return <Not_Found />;
  }

  const product = {
    ...selectedProduct,
    image: selectedProduct.image_url || selectedProduct.image,
    oldPrice: selectedProduct.old_price ?? selectedProduct.oldPrice,
    stockStatus:
      selectedProduct.stockStatus ||
      (Number(selectedProduct.stock) > 0 ? "In stock" : "Out of stock"),
  };
  const productImages = product.images?.length
    ? product.images
    : product.image
      ? [product.image]
      : [];
  const isUnavailable = Number(product.stock ?? 1) <= 0;
  const relatedProducts = (products.length ? products : apiProducts || [])
    .filter(
      (item) =>
        String(item.id) !== String(product.id) &&
        item.category === product.category,
    )
    .slice(0, 4);

  if (isLoading) return <LoadingSkeleton variant="product-detail" />;

  return (
    <div className="product-detail">
      {/* Breadcrumbs show the product's place in the catalogue */}
      <nav className="product-detail__breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li aria-hidden="true">
            <FiChevronRight />
          </li>
          <li>
            <Link to={categoryPathFor(product.category)}>
              {product.category}
            </Link>
          </li>
          <li aria-hidden="true">
            <FiChevronRight />
          </li>
          <li aria-current="page">{product.name}</li>
        </ol>
      </nav>

      {/* Product gallery, pricing, availability, and purchase actions */}
      <section className="product-detail__overview">
        <div className="product-detail__gallery">
          <div className="product-detail__main-image">
            {product.offer && (
              <span className="product-detail__discount">
                {product.offer} OFF
              </span>
            )}
            {productImages[0] && (
              <img src={productImages[0]} alt={product.name} />
            )}
          </div>
          {productImages.length > 1 && (
            <div
              className="product-detail__thumbnails"
              aria-label="Product images"
            >
              {productImages.map((image, index) => (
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
          )}
        </div>

        <div className="product-detail__info">
          <p className="product-detail__category">{product.category}</p>
          <h1>{product.name}</h1>
          {product.size && (
            <p className="product-detail__size">{product.size}</p>
          )}
          <div className="product-detail__price">
            <strong>{product.price}</strong>
            {Number(product.oldPrice) > Number(product.price) && (
              <del>{product.oldPrice}</del>
            )}
            {product.offer && <span>{product.offer} OFF</span>}
          </div>
          <p className="product-detail__tax-note">Inclusive of all taxes</p>

          <div className="product-detail__availability">
            <p>
              <FiCheckCircle aria-hidden="true" />
              {product.stockStatus}
            </p>
            {product.deliveryTime && <p>{product.deliveryTime}</p>}
          </div>

          <div className="product-detail__purchase">
            {isUnavailable ? (
              <button type="button" className="product-detail__add" disabled>
                Out of Stock
              </button>
            ) : (
              <>
                <Cart_Quantity_Control
                  product={product}
                  buttonClassName="product-detail__add"
                  controlClassName="cart-quantity-control--wide"
                >
                  Add to Cart
                </Cart_Quantity_Control>
                <Link to="/checkout">
                  <button
                    type="button"
                    className="product-detail__buy"
                    onClick={() => {
                      const existingItem = items.some(
                        (item) => String(item.id) === String(product.id),
                      );
                      if (!existingItem) {
                        addToCart(product);
                      }
                    }}
                  >
                    Buy Now
                  </button>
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
        </div>
      </section>

      {product.description && (
        <section className="product-detail__description">
          <h2>About this product</h2>
          <p>{product.description}</p>
        </section>
      )}

      <section className="product-detail__specifications">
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
                <dt>Stock</dt>
                <dd>{product.stock}</dd>
              </div>
            </dl>
          </section>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="product-detail__related">
          <div className="product-detail__related-heading">
            <div>
              <p>You may also like</p>
              <h2>Related products</h2>
            </div>
            <span>More products from this category</span>
          </div>
          <div className="product-detail__related-grid">
            {relatedProducts.map((relatedProduct) => (
              <Link
                className="product-detail__related-link"
                to={`/product/${relatedProduct.id}`}
                state={{ product: relatedProduct }}
                key={relatedProduct.id}
              >
                <article className="product-detail__related-card">
                  <div className="product-detail__related-image">
                    <img
                      src={relatedProduct.image_url || relatedProduct.image}
                      alt={relatedProduct.name}
                    />
                  </div>
                  {relatedProduct.size && <p>{relatedProduct.size}</p>}
                  <h3>{relatedProduct.name}</h3>
                  <strong>{relatedProduct.price}</strong>
                </article>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Product_Detail;
