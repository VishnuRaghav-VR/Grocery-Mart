import { memo, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { RiArrowDropDownLine } from "react-icons/ri";
import { categories, categoryPathFor } from "../../data/Data.js";
import "./DropDown_btn.css";

const DropDown_btn = ({ compact = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const visibleCategories = compact ? categories.slice(0, 6) : categories;

  return (
    <div
      className={`category-menu${compact ? " category-menu--compact" : ""}`}
      onMouseLeave={() => setIsOpen(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setIsOpen(false);
      }}
    >
      <button
        type="button"
        className="category-menu__trigger"
        aria-label="Browse categories"
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <RiArrowDropDownLine aria-hidden="true" size={24} />
        <span>Categories</span>
      </button>
      {isOpen && (
        <div className="category-menu__panel">
          <div className="category-menu__header">
            <div>
              <h2>Shop by category</h2>
              <p>Explore fresh picks and everyday essentials</p>
            </div>
            <Link
              className="category-menu__all"
              to="/categories"
              onClick={() => setIsOpen(false)}
            >
              All categories
              <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="category-menu__grid">
            {visibleCategories.map((category) => (
              <Link
                to={categoryPathFor(category.name)}
                key={category.id}
                onClick={() => setIsOpen(false)}
              >
                <span className="category-menu__image" aria-hidden="true">
                  <img src={category.image} alt="" loading="lazy" />
                </span>
                <span className="category-menu__name">{category.name}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default memo(DropDown_btn);
