import { Link } from "react-router-dom";
import "./About.css";

const About = () => {
  return (
    <section className="about-page">
      <section className="about-page__hero">
        <p>Our story</p>
        <h1>Fresh groceries, closer to home.</h1>
        <span>
          Subh-Mart makes everyday shopping simple with fresh picks, trusted
          essentials, and a neighbourhood-first approach.
        </span>
        <Link to="/categories">Explore categories</Link>
      </section>
      <section className="about-page__values" aria-label="What we care about">
        <article>
          <span aria-hidden="true">🥬</span>
          <h2>Fresh by choice</h2>
          <p>Thoughtful everyday picks for your kitchen and home.</p>
        </article>
        <article>
          <span aria-hidden="true">🤝</span>
          <h2>Made for neighbours</h2>
          <p>A friendly, convenient way to shop the essentials you need.</p>
        </article>
        <article>
          <span aria-hidden="true">🚲</span>
          <h2>At your doorstep</h2>
          <p>Browse online and plan your grocery run in a few simple steps.</p>
        </article>
      </section>
      <p className="about-page__note">
        This page is a frontend preview. Store and delivery details are sample
        content.
      </p>
    </section>
  );
};

export default About