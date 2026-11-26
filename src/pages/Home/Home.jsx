import "./Home.css";
import { Link } from "react-router-dom";
import Best_deals from "../../components/Best_Deals/Best_deals";
import Benefits from "../../components/Benefits/Benefits";
import Footer from "../../components/Footer/Footer";

const categories = [
  {
    id: 1,
    name: "Paan Corner",
    icon: "🍃",
  },
  {
    id: 2,
    name: "Dairy, Bread & Eggs",
    icon: "🥛",
  },
  {
    id: 3,
    name: "Fruits & Vegetables",
    icon: "🍌",
  },
  {
    id: 4,
    name: "Cold Drinks & Juices",
    icon: "🥤",
  },
  {
    id: 5,
    name: "Snacks & Munchies",
    icon: "🍟",
  },
  {
    id: 6,
    name: "Breakfast & Instant Food",
    icon: "🥣",
  },
  {
    id: 7,
    name: "Sweet Tooth",
    icon: "🍫",
  },
  {
    id: 8,
    name: "Bakery & Biscuits",
    icon: "🍪",
  },
  {
    id: 9,
    name: "Tea, Coffee & Milk Drinks",
    icon: "☕",
  },
  {
    id: 10,
    name: "Atta, Rice & Dal",
    icon: "🌾",
  },
  {
    id: 11,
    name: "Masala, Oil & More",
    icon: "🌶️",
  },
  {
    id: 12,
    name: "Sauces & Spreads",
    icon: "🍯",
  },
  {
    id: 13,
    name: "Chicken, Meat & Fish",
    icon: "🍗",
  },
  {
    id: 14,
    name: "Organic & Healthy Living",
    icon: "🥬",
  },
  {
    id: 15,
    name: "Baby Care",
    icon: "🍼",
  },
  {
    id: 16,
    name: "Pharma & Wellness",
    icon: "💊",
  },
  {
    id: 17,
    name: "Cleaning Essentials",
    icon: "🧹",
  },
  {
    id: 18,
    name: "Home & Office",
    icon: "🧻",
  },
  {
    id: 19,
    name: "Personal Care",
    icon: "🧴",
  },
  {
    id: 20,
    name: "Pet Care",
    icon: "🐾",
  },
];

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

        {/* this is category section */}
        <section className="category-section">
          <div className="category__content">
            <h2>🌿 Shop by Category</h2>
            <Link to="/categories" className="view-all-link">
              View All →
            </Link>
          </div>
          <div className="category__container">
            <div className="category__grid">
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
          </div>
        </section>

        {/* this is best deals section */}
        <section className="best-deals-section">
          <Best_deals />
        </section>

        <section>
          <Benefits />
        </section>

      </div>
      <section>
        <Footer />
      </section>
    </>
  );
};

export default Home;
