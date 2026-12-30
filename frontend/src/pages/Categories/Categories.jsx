import { Link } from "react-router-dom";
import { categories, categoryPathFor } from "../../data/Data.js";
import "./Categories.css";

const Categories = () => (
  <section className="categories-page">
    <nav className="categories-page__breadcrumb" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">Categories</span>
    </nav>
    <header className="categories-page__header">
      <p>Find your everyday essentials</p>
      <h1>Shop by Category</h1>
      <span>Choose an aisle to explore fresh picks and daily favourites.</span>
    </header>
    <div className="categories-page__grid">
      {categories.map((category) => (
        <Link
          className="categories-page__card"
          to={categoryPathFor(category.name)}
          key={category.id}
        >
          <span className="categories-page__icon" aria-hidden="true">
            <img src={category.image} alt="" loading="lazy" />
          </span>
          <strong>{category.name}</strong>
        </Link>
      ))}
    </div>
  </section>
);

export default Categories;
