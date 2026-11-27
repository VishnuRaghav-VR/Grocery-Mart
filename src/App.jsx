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
import { useCallback, useState } from "react";
import Order_Success from "./pages/Order_Success/Order_Success";
import Orders from "./pages/Orders/Orders";
import Order_Details from "./pages/Order_Details/Order_Details";
import Account from "./pages/Account/Account";
import Help from "./pages/Help/Help";
import Not_Found from "./pages/Not_Found/Not_Found";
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
      {pathname !== "/search" && !isAuthPage && (
        <Navbar onOpenCart={() => setIsCartOpen(true)} />
      )}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/shop/:categorySlug" element={<Shop_Category />} />
          <Route path="/product/:productId" element={<Product_Detail />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<Order_Success />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/orders/:orderId" element={<Order_Details />} />
          <Route path="/account" element={<Account />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/verify-otp" element={<OtpPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/offers" element={<h1>Offers</h1>} />
          <Route path="/about" element={<h1>About Us</h1>} />
          <Route path="/contact" element={<h1>Contact</h1>} />
          <Route path="/help" element={<Help />} />
          <Route path="*" element={<Not_Found />} />
        </Routes>
      </main>
      <Cart
        isOpen={isCartOpen || pathname === "/cart"}
        onClose={closeCart}
        onProceedToCheckout={() => setIsCartOpen(false)}
      />
    </>
  );
}

export default App;
