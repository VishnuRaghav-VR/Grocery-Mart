import { memo, useCallback, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import "./Shop_Category.css";

const ShopProductCard = memo(({ product, onAddToCart }) => (
  <article className="shop-category-page__card">
    <img src={product.image} alt={product.name} />
    <h2>{product.name}</h2>
    <p>{product.size}</p>
    <div className="shop-category-page__card-footer">
      <strong>{product.price}</strong>
      <button type="button" onClick={() => onAddToCart(product)}>
        Add to Cart
      </button>
    </div>
  </article>
));

const Shop_Category = () => {
  const [, setCart] = useState([]);
  const { categorySlug } = useParams();
  const { state } = useLocation();
  const handleAddToCart = useCallback((product) => {
    setCart((currentCart) => [...currentCart, product]);
    alert(`Added ${product.name} to cart!`);
  }, []);
  const title =
    state?.categoryTitle ||
    categorySlug
      .replaceAll("-", " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  const products = Array.isArray(state?.products) ? state.products : [];

  return (
    <section className="shop-category-page">
      <h1>{title}</h1>
      {products.length > 0 ? (
        <div className="shop-category-page__grid">
          {products.map((product, index) => (
            <ShopProductCard
              key={product.id ?? `${product.name}-${index}`}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      ) : (
        <p className="shop-category-page__empty">
          No products are available for this category yet.
        </p>
      )}
    </section>
  );
};

export default Shop_Category;
