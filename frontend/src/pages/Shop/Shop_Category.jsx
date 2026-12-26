import { memo, useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";
import Input from "../../components/Input/Input";
import { EmptyState } from "../../components/Customer_UI/Customer_UI";
import {
  categories,
  categoryPathFor,
  productSections,
} from "../../data/Data.js";
import "./Shop_Category.css";
import Cart_Quantity_Control from "../../components/Cart_Quantity_Control/Cart_Quantity_Control";
import { getproducts } from "../../api/products";

/*
 * Props:
 * - product: each API/fallback product in the category grid
 * - category: category name derived by Shop_Category.jsx
 */
const ShopProductCard = memo(({ product, category }) => (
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
      <Cart_Quantity_Control
        product={{ ...product, category }}
      />
    </div>
  </article>
));

const Shop_Category = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [apiProducts, setApiProducts] = useState([]);
  const { categorySlug } = useParams();
  const { state } = useLocation();
  useEffect(() => {
    let isActive = true;

    getproducts()
      .then((products) => {
        if (isActive) setApiProducts(products);
      })
      .catch((error) => console.error("Error fetching products:", error));

    return () => {
      isActive = false;
    };
  }, []);

  const section = productSections.find(
    (item) => item.categoryPath.split("/").pop() === categorySlug,
  );
  const category = categories.find(
    (item) => categoryPathFor(item.name).split("/").pop() === categorySlug,
  );
  const title =
    state?.categoryTitle ||
    section?.title ||
    category?.name ||
    categorySlug
      .replaceAll("-", " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  const products =
    state?.products?.length > 0
      ? state.products
      : apiProducts.filter(
          (product) =>
            categoryPathFor(product.category).split("/").pop() === categorySlug,
        );
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.trim().toLowerCase()),
  );

  return (
    <section className="shop-category-page">
      <nav className="shop-category-page__breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <FiChevronRight aria-hidden="true" />
        <Link to="/categories">Categories</Link>
        <FiChevronRight aria-hidden="true" />
        <span aria-current="page">{title}</span>
      </nav>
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
            />
          ))}
        </div>
      ) : (
        <EmptyState
          type="search"
          title={products.length > 0 ? "No matching products" : "Coming soon"}
          message={
            products.length > 0
              ? "Try another product name or browse more categories."
              : "We’re adding fresh picks to this category. Explore other aisles in the meantime."
          }
          actionLabel="Browse Categories"
          actionTo="/categories"
        />
      )}
    </section>
  );
};

export default Shop_Category;
