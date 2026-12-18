import { memo, useState } from "react";
import { Link } from "react-router-dom";
import { RiArrowDropDownLine } from "react-icons/ri";
import { categories, categoryPathFor } from "../../data/Data.js";
import "./DropDown_btn.css";

const DropDown_btn = ({ compact = false }) => {
  const [isOpen, setIsOpen] = useState(false);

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
          <Link
            className="category-menu__all"
            to="/categories"
            onClick={() => setIsOpen(false)}
          >
            View all categories
          </Link>
          <div className="category-menu__grid">
            {categories.map((category) => (
              <Link
                to={categoryPathFor(category.name)}
                key={category.id}
                onClick={() => setIsOpen(false)}
              >
                <span aria-hidden="true">{category.icon}</span>
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default memo(DropDown_btn);
