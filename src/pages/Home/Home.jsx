import "./Home.css";

const categories = [
  {
    id: 1,
    name: "Fruits",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7SjmFRhyoQ6qxTBjsT00J4nNeKUTo00HW3se6XB-g5w&s=10"
  },
  {
    id: 2,
    name: "Vegetables",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7SjmFRhyoQ6qxTBjsT00J4nNeKUTo00HW3se6XB-g5w&s=10"  
  },
  {
    id: 3,
    name: "Dairy",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7SjmFRhyoQ6qxTBjsT00J4nNeKUTo00HW3se6XB-g5w&s=10"  
  }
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

            <div className="category__grid">
              {categories.map((category) => (
                <div key={category.id} className="category__card">
                  <img src={category.image} alt={category.name} />
                  <h3>{category.name}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
