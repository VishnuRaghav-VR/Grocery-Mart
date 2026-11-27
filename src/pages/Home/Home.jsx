import "./Home.css";
import { memo } from "react";
import { Link } from "react-router-dom";
import Best_deals from "../../components/Best_Deals/Best_deals";
import Benefits from "../../components/Benefits/Benefits";
import Footer from "../../components/Footer/Footer";
import Product_Section from "../../components/Product_Section/Product_Section";
import { categories, productSections } from "../../data/data";

const mobileCategoryGroups = [
  { title: "Kitchen", categoryIds: [2, 6, 8, 9, 10, 11, 12] },
  { title: "Fresh & Daily", categoryIds: [3, 13, 14] },
  { title: "Snacks & Drinks", categoryIds: [1, 4, 5, 7] },
  { title: "Home & Personal Care", categoryIds: [15, 16, 17, 18, 19, 20] },
].map(({ title, categoryIds }) => ({
  title,
  categories: categories.filter((category) =>
    categoryIds.includes(category.id),
  ),
}));

const handleAddToCart = (product) => {
  alert(`${product.name} added to cart.`);
};

const Home = () => {
  return (
    <>
      <div className="home-container">
        <section className="hero">
          <div className="hero__content">
            <p>🌿 Fresh & Healthy</p>
            <h1>Fresh & Healthy Groceries</h1>
            <span>Premium Quality. Best Price.</span>
            <button>Shop Now →</button>
          </div>
        </section>

        <section>
          <Benefits />
        </section>

        {/* this is category section */}
        <section className="category-section">
          <div className="category__content">
            <h2>🌿 Shop by Category</h2>
            <Link to="/categories" className="view-all-link">
              View All →
            </Link>
          </div>
          <div className="category__container">
            <div className="category__grid category__grid--desktop">
              {categories.map((category) => (
                <Link
                  to={`/shop/${category.name.toLowerCase().replaceAll(" ", "-")}`}
                  key={category.id}
                >
                  <div className="category__card">
                    <div className="category__icon" aria-hidden="true">
                      {category.icon}
                    </div>
                    <h3>{category.name}</h3>
                  </div>
                </Link>
              ))}
            </div>
            <div className="category-groups">
              {mobileCategoryGroups.map((group) => (
                <section className="category-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="category-group__grid">
                    {group.categories.map((category) => (
                      <Link
                        to={`/shop/${category.name.toLowerCase().replaceAll(" ", "-")}`}
                        key={category.id}
                      >
                        <div className="category__card">
                          <div className="category__icon" aria-hidden="true">
                            {category.icon}
                          </div>
                          <h3>{category.name}</h3>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </section>

        {/* this is best deals section */}
        <section className="best-deals-section">
          <Best_deals />
        </section>

        {productSections.map((section) => (
          <Product_Section
            key={section.categoryPath}
            title={section.title}
            products={section.products}
            categoryPath={section.categoryPath}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
      <section>
        <Footer />
      </section>
    </>
  );
};

export default memo(Home);
