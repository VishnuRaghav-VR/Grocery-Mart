import "./Home.css";
import { Link } from "react-router-dom";
import Best_deals from "../../components/Best_Deals/Best_deals";
import Benefits from "../../components/Benefits/Benefits";
import Footer from "../../components/Footer/Footer";

const categories = [
  {
    id: 1,
    name: "Fruits & Vegetables",
    icon: "🍎",
  },
  {
    id: 2,
    name: "Dairy & Breakfast",
    icon: "🥛",
  },
  {
    id: 3,
    name: "Snacks & Biscuits",
    icon: "🍪",
  },
  {
    id: 4,
    name: "Beverages",
    icon: "🥤",
  },
  {
    id: 5,
    name: "Personal Care",
    icon: "🧴",
  },
  {
    id: 6,
    name: "Home Care",
    icon: "🧼",
  },
  {
    id: 7,
    name: "Grains & Pulses",
    icon: "🌾",
  },
  {
    id: 8,
    name: "More",
    icon: "•••",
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

        <section>
          <Footer />
        </section>
      </div>
    </>
  );
};

export default Home;
