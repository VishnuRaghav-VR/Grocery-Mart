import "./Home.css";
import { memo, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Best_deals from "../../components/Best_Deals/Best_deals";
import Benefits from "../../components/Benefits/Benefits";
import Product_Section from "../../components/Product_Section/Product_Section";
import {
  categories,
  categoryPathFor,
  productSections,
} from "../../data/Data.js";
import { getproducts } from "../../api/products";

const Home = () => {
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError("");

    const fetchProducts = async () => {
      try {
        const fetchedProducts = await getproducts();
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
        setError("Failed to fetch products. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchProducts();
  }, [retryCount]);
  return (
    <>
      <div className="home-container">
        {/* Main promotional banner */}
        <section className="hero">
          <div className="hero__content">
            <p>🌿 Fresh & Healthy</p>
            <h1>Fresh & Healthy Groceries</h1>
            <span>Premium Quality. Best Price.</span>
            <Link to="/categories" className="hero__shop-link">
              Shop Now →
            </Link>
          </div>
        </section>

        {/* Store benefits and delivery highlights */}
        <section>
          <Benefits />
        </section>

        {/* Browse every category while keeping product carousels focused on featured aisles. */}
        <section className="category-section" id="category-section">
          <div className="category__content">
            <h2>🌿 Shop by Category</h2>
            <Link
              to="/categories"
              className="view-all-link"
              aria-label="View all categories"
            >
              All categories →
            </Link>
          </div>
          <div className="category__container">
            <div className="category__grid">
              {categories.map((category) => (
                <Link to={categoryPathFor(category.name)} key={category.id}>
                  <div className="category__card">
                    <div className="category__icon" aria-hidden="true">
                      <img src={category.image} alt="image" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {loading && <p>Loading products...</p>}
        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={() => setRetryCount((count) => count + 1)}>Retry</button>
          </div>
        )}

        {!loading && !error && (
          <>
          {/* Current best deals */}
        {products.some((product) => product.offer) && (
          <section className="best-deals-section">
            <Best_deals
              products={products.filter((product) => product.offer)}
            />
          </section>
        )}

        {/* Product carousels grouped by category */}
        {productSections.map((section) => {
          const sectionProducts = products.filter(
            (product) =>
              product.category?.trim().toLowerCase() ===
              section.title.toLowerCase(),
          );

          return (
            <Product_Section
            key={section.categoryPath}
            title={section.title}
            products={sectionProducts}
            categoryPath={section.categoryPath}
            />
          );
        })}
          </>
        )}
      </div>
    </>
  );
};

export default memo(Home);
