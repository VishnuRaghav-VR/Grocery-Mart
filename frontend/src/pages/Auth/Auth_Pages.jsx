import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiEye,
  FiLock,
  FiMail,
  FiPhone,
  FiUser,
} from "react-icons/fi";
import "./Auth_Pages.css";

// Shared promotional and form layout for all authentication screens.
const AuthLayout = ({ children, variant = "login" }) => (
  <div className={`auth-page auth-page--${variant}`}>
    <aside className="auth-promo">
      <Link to="/" className="auth-brand">
        <span aria-hidden="true">🌿</span>
        Subh-Mart
      </Link>
      <div className="auth-promo__copy">
        <span>Freshness, at your fingertips</span>
        <h2>Good food.<br />Good days.</h2>
        <p>Everyday groceries and fresh picks, delivered with care.</p>
        <div className="auth-promo__offer">
          <strong>Fresh picks, happy prices</strong>
          <span>Your neighbourhood grocery, made easy.</span>
        </div>
      </div>
      <p className="auth-promo__footer">A little freshness goes a long way.</p>
    </aside>
    <section className="auth-form-side">
      <Link to="/" className="auth-brand auth-brand--mobile">
        <span aria-hidden="true">🌿</span>
        Subh-Mart
      </Link>
      <div className="auth-form-card">{children}</div>
    </section>
  </div>
);

const AuthField = ({ label, type = "text", placeholder, icon: Icon }) => (
  <label className="auth-field">
    <span>{label}</span>
    <span className="auth-field__input">
      {Icon && <Icon aria-hidden="true" />}
      <input type={type} placeholder={placeholder} />
    </span>
  </label>
);

const PasswordField = ({ label = "Password", placeholder = "Enter your password" }) => (
  <label className="auth-field">
    <span>{label}</span>
    <span className="auth-field__input">
      <FiLock aria-hidden="true" />
      <input type="password" placeholder={placeholder} />
      <button type="button" aria-label="Show password">
        <FiEye aria-hidden="true" />
      </button>
    </span>
  </label>
);

// Login, registration, verification, and password-recovery screens.
export const LoginPage = () => (
  <AuthLayout variant="login">
    <p className="auth-form-card__eyebrow">Welcome back</p>
    <h1>Login to your account</h1>
    <p className="auth-form-card__intro">Fresh groceries are just a few steps away.</p>
    <div className="auth-form-fields">
      <AuthField
        label="Email or phone number"
        placeholder="you@example.com or phone number"
        icon={FiMail}
      />
      <PasswordField />
    </div>
    <div className="auth-form-card__options">
      <label><input type="checkbox" /> Remember me</label>
      <Link to="/forgot-password">Forgot password?</Link>
    </div>
    <button type="button" className="auth-primary-button">Login</button>
    <p className="auth-form-card__switch">
      New to Subh-Mart? <Link to="/register">Create an account</Link>
    </p>
  </AuthLayout>
);

export const RegisterPage = () => (
  <AuthLayout variant="register">
    <p className="auth-form-card__eyebrow">Join the neighbourhood</p>
    <h1>Create your account</h1>
    <p className="auth-form-card__intro">Get your everyday essentials delivered fresh.</p>
    <div className="auth-form-fields">
      <AuthField label="Full name" placeholder="Your name" icon={FiUser} />
      <AuthField
        label="Email or phone number"
        placeholder="you@example.com or phone number"
        icon={FiMail}
      />
      <PasswordField />
    </div>
    <button type="button" className="auth-primary-button">Register</button>
    <p className="auth-form-card__switch">
      Already have an account? <Link to="/login">Login</Link>
    </p>
  </AuthLayout>
);

export const OtpPage = () => (
  <AuthLayout variant="otp">
    <Link to="/forgot-password" className="auth-back-link">
      <FiArrowLeft aria-hidden="true" />
      Back
    </Link>
    <p className="auth-form-card__eyebrow">Verify your contact</p>
    <h1>Enter verification code</h1>
    <p className="auth-form-card__intro">
      We sent a one-time code to <strong>aarav.sharma@email.com</strong>
    </p>
    <div className="auth-otp-inputs" aria-label="One-time passcode">
      {Array.from({ length: 6 }, (_, index) => (
        <input
          aria-label={`Digit ${index + 1}`}
          autoComplete={index === 0 ? "one-time-code" : "off"}
          inputMode="numeric"
          key={index}
          maxLength={1}
          type="text"
        />
      ))}
    </div>
    <p className="auth-otp-resend">Didn’t receive the code? <button type="button">Resend code</button></p>
    <Link to="/reset-password" className="auth-primary-button">
      Continue
      <FiArrowRight aria-hidden="true" />
    </Link>
  </AuthLayout>
);

export const ForgotPasswordPage = () => (
  <AuthLayout variant="forgot">
    <Link to="/login" className="auth-back-link">
      <FiArrowLeft aria-hidden="true" />
      Back to Login
    </Link>
    <p className="auth-form-card__eyebrow">Account recovery</p>
    <h1>Forgot password?</h1>
    <p className="auth-form-card__intro">
      Enter the email or phone number linked to your account to receive a verification code.
    </p>
    <div className="auth-form-fields">
      <AuthField
        label="Email or phone number"
        placeholder="you@example.com or phone number"
        icon={FiPhone}
      />
    </div>
    <Link to="/verify-otp" className="auth-primary-button">
      Send verification code
      <FiArrowRight aria-hidden="true" />
    </Link>
    <p className="auth-form-card__switch">
      Remembered your password? <Link to="/login">Login</Link>
    </p>
  </AuthLayout>
);

export const ResetPasswordPage = () => {
  const [showSuccessPreview, setShowSuccessPreview] = useState(false);

  if (showSuccessPreview) {
    return (
      <AuthLayout variant="reset">
        <span className="auth-reset-success">
          <FiCheckCircle aria-hidden="true" />
        </span>
        <p className="auth-form-card__eyebrow">All set</p>
        <h1>Password reset successful</h1>
        <p className="auth-form-card__intro">
          This is a static preview of the password reset confirmation.
        </p>
        <Link to="/login" className="auth-primary-button">
          Back to Login
          <FiArrowRight aria-hidden="true" />
        </Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout variant="reset">
      <Link to="/login" className="auth-back-link">
        <FiArrowLeft aria-hidden="true" />
        Back to Login
      </Link>
      <p className="auth-form-card__eyebrow">Choose a new password</p>
      <h1>Reset password</h1>
      <p className="auth-form-card__intro">Create a new password for your account.</p>
      <div className="auth-form-fields">
        <PasswordField label="New password" />
        <PasswordField label="Confirm password" placeholder="Re-enter your password" />
      </div>
      <button
        type="button"
        className="auth-primary-button"
        onClick={() => setShowSuccessPreview(true)}
      >
        Reset password
        <FiArrowRight aria-hidden="true" />
      </button>
    </AuthLayout>
  );
};

export default LoginPage;
