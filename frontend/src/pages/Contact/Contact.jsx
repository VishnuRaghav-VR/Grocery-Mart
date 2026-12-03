import { useState } from "react";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { ToastSnackbar } from "../../components/Customer_UI/Customer_UI";
import "./Contacte.css";

const Contact = () => {
  const [showPreviewNotice, setShowPreviewNotice] = useState(false);

  return (
    <section className="contact-page">
      <header className="contact-page__header">
        <p>We’re here to help</p>
        <h1>Contact Us</h1>
        <span>Questions about Subh-Mart? Reach out using the details below.</span>
      </header>

      <div className="contact-page__layout">
        <div className="contact-page__details">
          <article>
            <FiPhone aria-hidden="true" />
            <div>
              <h2>Call us</h2>
              <a href="tel:+919876543210">+91 98765 43210</a>
            </div>
          </article>
          <article>
            <FiMail aria-hidden="true" />
            <div>
              <h2>Email</h2>
              <a href="mailto:support@subhmart.com">support@subhmart.com</a>
            </div>
          </article>
          <article>
            <FiMapPin aria-hidden="true" />
            <div>
              <h2>Visit</h2>
              <p>New Delhi, India</p>
            </div>
          </article>
        </div>

        <div className="contact-page__form-panel">
          <h2>Send us a message</h2>
          <p>Share a few details and we’ll be happy to help.</p>
          <div className="contact-page__form">
            <label>
              Your name
              <input type="text" placeholder="Enter your name" />
            </label>
            <label>
              Email address
              <input type="email" placeholder="you@example.com" />
            </label>
            <label className="contact-page__message">
              Message
              <textarea rows="5" placeholder="How can we help?" />
            </label>
            <button type="button" onClick={() => setShowPreviewNotice(true)}>
              Send message
            </button>
          </div>
          <span className="contact-page__preview-note">
            Contact form is a UI preview; messages are not submitted.
          </span>
        </div>
      </div>
      {showPreviewNotice && (
        <ToastSnackbar
          type="info"
          message="Preview only. Your message has not been sent."
          onDismiss={() => setShowPreviewNotice(false)}
        />
      )}
    </section>
  );
};

export default Contact;