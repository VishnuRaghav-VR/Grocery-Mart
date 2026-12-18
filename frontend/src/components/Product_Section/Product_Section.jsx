import { memo, useRef, useState,useEffect } from "react";
import { Link } from "react-router-dom";
import { FaChevronLeft, FaChevronRight, FaRegClock } from "react-icons/fa";
import Cart_Quantity_Control from "../Cart_Quantity_Control/Cart_Quantity_Control";
import "./Product_section.css";

const Product_Section = memo(({
  title,
  products,
  categoryPath,
}) => {
  const productListRef = useRef(null);
  const categorySlug = title
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const seeAllPath = categoryPath || `/shop/${categorySlug}`;
  const categoryState = { categoryTitle: title, products };

  const scrollProducts = (direction) => {
    productListRef.current?.scrollBy({
      left: productListRef.current.clientWidth * 0.75 * direction,
      behavior: "smooth",
    });
  };


  const [Products, setProducts] = useState([])

   useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products")
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <section className="product-section" aria-label={title}>
      <div className="product-section__header">
        <h2>{title}</h2>
        <Link
          to={seeAllPath}
          state={categoryState}
          className="product-section__see-all"
        >
          See all
        </Link>
      </div>

      <div className="product-section__carousel">
        <div
          className="product-section__list"
          ref={productListRef}
          aria-label={`${title} products`}
        >
          {Products.map((product) => (
            <article className="product-section__card" key={product.id}>
              <Link
                className="product-section__product-link"
                to={`/product/${product.id}`}
                state={{ product: { ...product, category: title } }}
              >
                <div className="product-section__image">
                  <img src={product.image} alt={product.name} loading="lazy" />
                </div>
                <span className="product-section__delivery">
                  <FaRegClock aria-hidden="true" />
                  {product.deliveryTime || "20 MINS"}
                </span>
                <h3>{product.name}</h3>
                <p className="product-section__size">{product.size}</p>
              </Link>
              <div className="product-section__card-footer">
                <Link
                  className="product-section__price-link"
                  to={`/product/${product.id}`}
                  state={{ product: { ...product, category: title } }}
                >
                  <strong>{product.price}</strong>
                </Link>
                <Cart_Quantity_Control product={product} />
              </div>
            </article>
          ))}

          <Link
            to={seeAllPath}
            state={categoryState}
            className="product-section__more"
          >
            <span>More</span>
            <FaChevronRight aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="product-section__previous"
          aria-label={`Scroll ${title} products left`}
          onClick={() => scrollProducts(-1)}
        >
          <FaChevronLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          className="product-section__next"
          aria-label={`Scroll ${title} products right`}
          onClick={() => scrollProducts(1)}
        >
          <FaChevronRight aria-hidden="true" />
        </button>
      </div>
    </section>
  );
});

export default Product_Section;
