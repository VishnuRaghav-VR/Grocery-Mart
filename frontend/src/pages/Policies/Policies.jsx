import { Link } from "react-router-dom";
import "./Policies.css";

const privacySections = [
  {
    title: "Information shown in this preview",
    text: "This frontend uses sample account and order details to demonstrate the interface. Forms do not transmit or store information.",
  },
  {
    title: "How information would be used",
    text: "A live store should explain how account, delivery, and support information is collected and used before accepting it.",
  },
  {
    title: "Your choices",
    text: "You can review and update the static profile and address layouts in My Account. Changes are not persisted in this preview.",
  },
  {
    title: "Questions",
    text: "For questions about this sample policy page, visit Contact Us.",
  },
];

const termsSections = [
  {
    title: "Frontend preview",
    text: "Product, price, delivery, order, and account details on this site are sample content. Purchase and payment actions are not processed.",
  },
  {
    title: "Availability and pricing",
    text: "A production store should confirm current availability, prices, taxes, and delivery charges before an order is placed.",
  },
  {
    title: "Orders and delivery",
    text: "Order status and delivery information in this project are visual examples and do not represent a real order.",
  },
  {
    title: "Support",
    text: "If you need help with the interface preview, use the Contact Us page.",
  },
];

/*
 * Props:
 * - title/intro/sections: passed from PrivacyPolicy or TermsAndConditions
 *   with static values and arrays declared in this file
 */
const PolicyPage = ({ title, intro, sections }) => (
  <section className="policy-page">
    <nav className="policy-page__breadcrumb" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{title}</span>
    </nav>
    <header>
      <p>Subh-Mart information</p>
      <h1>{title}</h1>
      <span>{intro}</span>
    </header>
    <div className="policy-page__sections">
      {sections.map((section) => (
        <article key={section.title}>
          <h2>{section.title}</h2>
          <p>{section.text}</p>
        </article>
      ))}
    </div>
    <p className="policy-page__note">
      This page contains frontend preview text, not legal advice.
    </p>
  </section>
);

export const PrivacyPolicy = () => (
  <PolicyPage
    title="Privacy Policy"
    intro="A clear overview of how a live grocery service could handle your information."
    sections={privacySections}
  />
);

export const TermsAndConditions = () => (
  <PolicyPage
    title="Terms & Conditions"
    intro="Please review these sample terms describing this frontend-only store preview."
    sections={termsSections}
  />
);
