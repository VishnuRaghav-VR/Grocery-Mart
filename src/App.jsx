import Navbar from "./components/Navbar/Navbar";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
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
import { useCallback, useState } from "react";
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

function App() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const isAuthPage = [
    "/login",
    "/register",
    "/verify-otp",
    "/forgot-password",
    "/reset-password",
  ].includes(pathname);

  const closeCart = useCallback(() => {
    setIsCartOpen(false);
    if (pathname === "/cart") navigate("/", { replace: true });
  }, [navigate, pathname]);

  return (
    <>
      {pathname === "/" && (
        <Top_Head />
      )}
      {!isAuthPage && (
        <Navbar onOpenCart={() => setIsCartOpen(true)} />
      )}
      <main>
        <Routes>
          <Route path="/" element={<Home onOpenCart={() => setIsCartOpen(true)} />} />
          <Route
            path="/cart"
            element={<Home onOpenCart={() => setIsCartOpen(true)} />}
          />
          <Route path="/search" element={<Search />} />
          <Route path="/categories" element={<Categories />} />
          <Route
            path="/shop/:categorySlug"
            element={<Shop_Category onOpenCart={() => setIsCartOpen(true)} />}
          />
          <Route
            path="/product/:productId"
            element={<Product_Detail onOpenCart={() => setIsCartOpen(true)} />}
          />
          <Route
            path="/wishlist"
            element={<Wishlist onOpenCart={() => setIsCartOpen(true)} />}
          />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<Order_Success />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/track-order" element={<Orders />} />
          <Route path="/orders/:orderId" element={<Order_Details />} />
          <Route path="/account" element={<Account />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/verify-otp" element={<OtpPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route
            path="/offers"
            element={<Offers onOpenCart={() => setIsCartOpen(true)} />}
          />
          <Route
            path="/best-deals"
            element={<Offers onOpenCart={() => setIsCartOpen(true)} />}
          />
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
      {!isAuthPage && <Footer />}
      <Cart
        isOpen={isCartOpen || pathname === "/cart"}
        onClose={closeCart}
        onProceedToCheckout={() => setIsCartOpen(false)}
      />
    </>
  );
}

export default App;
