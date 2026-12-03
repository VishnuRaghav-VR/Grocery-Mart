import { FaHeadset, FaMotorcycle, FaPercent, FaShieldAlt } from "react-icons/fa";
import "./Benefits.css";

const benefits = [
  { title: "100% Fresh", detail: "Guarantee", Icon: FaShieldAlt },
  { title: "Fast & Reliable", detail: "Delivery", Icon: FaMotorcycle },
  { title: "24/7 Customer", detail: "Support", Icon: FaHeadset },
  { title: "Best Prices", detail: "Always", Icon: FaPercent },
];

const Benefits = () => {
  return (
    <ul className="benefits-container" aria-label="Our benefits">
      {benefits.map(({ title, detail, Icon }) => (
        <li className="benefit" key={title}>
          <Icon className="benefit-icon" aria-hidden="true" />
          <p>
            <strong>{title}</strong>
            <span>{detail}</span>
          </p>
        </li>
      ))}
    </ul>
  );
};

export default Benefits;
