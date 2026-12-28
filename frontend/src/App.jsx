import Navbar from "./components/Navbar/Navbar";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home/Home";
import Search from "./pages/Search/Search";
import Shop_Category from "./pages/Shop/Shop_Category";
import Product_Detail from "./pages/Product_Detail/Product_Detail";
import Wishlist from "./pages/Wishlist/Wishlist";
import Checkout from "./pages/Checkout/Checkout";
import "./App.css";
import Top_Head from "./components/Top_Head/Top_Head";
import Cart from "./pages/Cart/Cart";
import Footer from "./components/Footer/Footer";
import { useCallback, useEffect, useState } from "react";
import Order_Success from "./pages/Order_Success/Order_Success";
import Orders from "./pages/Orders/Orders";
import Order_Details from "./pages/Order_Details/Order_Details";
import Account from "./pages/Account/Account";
import Help from "./pages/Help/Help";
import Not_Found from "./pages/Not_Found/Not_Found";
import Categories from "./pages/Categories/Categories";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Offers from "./pages/Offers/Offers";
import { PrivacyPolicy, TermsAndConditions } from "./pages/Policies/Policies";
import {
  ForgotPasswordPage,
  LoginPage,
  OtpPage,
  RegisterPage,
  ResetPasswordPage,
} from "./pages/Auth/Auth_Pages";

const readStoredTheme = () => {
  try {
    return window.localStorage.getItem("subh-mart-theme") === "dark"
      ? "dark"
      : "light";
  } catch (error) {
    console.error("Could not load the saved theme from localStorage.", error);
    return "light";
  }
};

function App() {
  const { pathname } = useLocation();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [theme, setTheme] = useState(readStoredTheme);
  const isAuthPage = [
    "/login",
    "/register",
    "/verify-otp",
    "/forgot-password",
    "/reset-password",
  ].includes(pathname);

  const closeCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);
  const openCart = useCallback(() => {
    setIsCartOpen(true);
  }, []);
  const toggleTheme = useCallback(() => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("subh-mart-theme", theme);
    } catch (error) {
      console.error("Could not save the selected theme to localStorage.", error);
    }
  }, [theme]);

  return (
    <>
    
      {/* Store announcement and shared site navigation */}
      {pathname === "/" && (
        <Top_Head />
      )}
      {!isAuthPage && (
        /* onOpenCart: App callback openCart() sets isCartOpen to true */
        <Navbar
          onOpenCart={openCart}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      )}
      {/* Page content is selected from the current URL */}
      <main>
        <Routes>
          {/* Storefront and product discovery */}
          <Route path="/" element={<Home/>} />
          <Route path="/search" element={<Search />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/shop/:categorySlug" element={<Shop_Category />} />
          <Route path="/product/:productId" element={<Product_Detail />} />
          <Route path="/wishlist" element={<Wishlist />} />
          {/* onOpenCart: App callback openCart(); items: CartContext cart items */}
          <Route
            path="/checkout"
            element={<Checkout onOpenCart={openCart} />}
          />
          {/* Order history and account pages */}
          <Route path="/order-success" element={<Order_Success />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/track-order" element={<Orders />} />
          <Route path="/orders/:orderId" element={<Order_Details />} />
          <Route path="/account" element={<Account />} />
          {/* Sign-in and password recovery */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/verify-otp" element={<OtpPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          {/* Promotions and best deals */}
          <Route path="/offers" element={<Offers />} />
          <Route path="/best-deals" element={<Offers />} />
          {/* Company information and customer support */}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/help" element={<Help />} />
          <Route path="/delivery" element={<Help />} />
          <Route path="/returns" element={<Help />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsAndConditions />} />
          <Route path="*" element={<Not_Found />} />
        </Routes>
      </main>
      {/* Shared footer is hidden on authentication screens */}
      {/* onOpenCart: App callback openCart() */}
      {!isAuthPage && <Footer onOpenCart={openCart} />}
      {/* Cart drawer stays available across routes */}
      {/* isOpen/onClose/onProceedToCheckout: App state and callbacks */}
      {/* items/actions: CartContext useCart() values and callbacks */}
      <Cart
        isOpen={isCartOpen}
        onClose={closeCart}
        onProceedToCheckout={() => setIsCartOpen(false)}
      />
    </>
  );
}

export default App;
