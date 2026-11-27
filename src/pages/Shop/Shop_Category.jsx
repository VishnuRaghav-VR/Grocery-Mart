import { memo, useCallback, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import Input from "../../components/Input/Input";
import "./Shop_Category.css";

const ShopProductCard = memo(({ product, category, onAddToCart }) => (
  <article className="shop-category-page__card">
    <Link
      className="shop-category-page__card-link"
      to={`/product/${product.id}`}
      state={{ product: { ...product, category } }}
    >
      <img src={product.image} alt={product.name} />
      <h2>{product.name}</h2>
      <p>{product.size}</p>
    </Link>
    <div className="shop-category-page__card-footer">
      <Link
        className="shop-category-page__price-link"
        to={`/product/${product.id}`}
        state={{ product: { ...product, category } }}
      >
        <strong>{product.price}</strong>
      </Link>
      <button type="button" onClick={() => onAddToCart(product)}>
        Add to Cart
      </button>
    </div>
  </article>
));

const Shop_Category = () => {
  const [, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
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
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.trim().toLowerCase()),
  );

  return (
    <section className="shop-category-page">
      <h1>{title}</h1>
      <div className="shop-category-page__search">
        <Input
          type="search"
          placeholder={`Search ${title} products`}
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          width="100%"
          height="42px"
          aria-label={`Search ${title} products`}
        />
      </div>
      {filteredProducts.length > 0 ? (
        <div className="shop-category-page__grid">
          {filteredProducts.map((product, index) => (
            <ShopProductCard
              key={product.id ?? `${product.name}-${index}`}
              product={product}
              category={title}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      ) : (
        <p className="shop-category-page__empty">
          {products.length > 0
            ? "No products match your search."
            : "No products are available for this category yet."}
        </p>
      )}
    </section>
  );
};

export default Shop_Category;
