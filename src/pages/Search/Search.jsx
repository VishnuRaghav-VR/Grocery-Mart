import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { IoMdSearch } from "react-icons/io";
import Input from "../../components/Input/Input";
import { EmptyState } from "../../components/Customer_UI/Customer_UI";
import { bestDeals, productSections } from "../../data/data";
import "./Search.css";

const searchableProducts = [];
const seenProducts = new Set();

const addSearchProduct = (product, category) => {
  const key = [
    product.name.toLowerCase(),
    category.toLowerCase(),
    product.size || "",
    product.price || "",
  ].join("|");
  

  if (!seenProducts.has(key)) {
    seenProducts.add(key);
    searchableProducts.push({ ...product, category });
  }
};

productSections.forEach((section) => {
  section.products.forEach((product) => {
    addSearchProduct(product, section.title);
  });
});

bestDeals.forEach((product) => {
  addSearchProduct(product, "Best Deals");
});

const Search = () => {
  const location = useLocation();
  const [query, setQuery] = useState(location.state?.initialQuery || "");
  const normalizedQuery = query.trim().toLowerCase();
  const results = useMemo(
    () =>
      normalizedQuery
        ? searchableProducts.filter((product) =>
            `${product.name} ${product.category} ${product.size || ""}`
              .toLowerCase()
              .includes(normalizedQuery),
          )
        : [],
    [normalizedQuery],
  );

  return (
    <section className="search-page">
      <header className="search-page__header">
        <h1>Search products</h1>
        <Link to="/" className="search-page__back">
          ← Back
        </Link>
      </header>

      <div className="search-page__input">
        <IoMdSearch className="search-page__icon" size={22} aria-hidden="true" />
        <Input
          autoFocus
          type="search"
          className="search-page__field"
          placeholder="What are you looking for?"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          width="100%"
          height="46px"
          aria-label="Search products"
        />
      </div>

      <div className="search-page__results" aria-live="polite">
        {!normalizedQuery ? (
          <p className="search-page__message">
            Start typing to find products.
          </p>
        ) : results.length > 0 ? (
          <>
            <p className="search-page__count">
              {results.length} {results.length === 1 ? "product" : "products"} found
            </p>
            <div className="search-page__grid">
              {results.map((product) => (
                <Link
                  className="search-page__card"
                  to={`/product/${product.id}`}
                  state={{ product }}
                  key={`${product.category}-${product.id || product.name}`}
                >
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <div className="search-page__card-details">
                    <span>{product.category}</span>
                    <h2>{product.name}</h2>
                    {product.size && <p>{product.size}</p>}
                    <strong>{product.price}</strong>
                  </div>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <EmptyState
            type="search"
            title="No products found"
            message={`We couldn’t find “${query.trim()}”. Try another search or explore our categories.`}
            actionLabel="Browse Categories"
            actionTo="/categories"
          />
        )}
      </div>
    </section>
  );
};

export default Search;
