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

function App() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [isCartOpen, setIsCartOpen] = useState(false);

  const closeCart = useCallback(() => {
    setIsCartOpen(false);
    if (pathname === "/cart") navigate("/", { replace: true });
  }, [navigate, pathname]);

  return (
    <>
      {pathname === "/" && (
        <Top_Head />
      )}
      {pathname !== "/search" && (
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
          <Route path="/offers" element={<h1>Offers</h1>} />
          <Route path="/about" element={<h1>About Us</h1>} />
          <Route path="/contact" element={<h1>Contact</h1>} />
          <Route path="*" element={<h1>Page Not Found</h1>} />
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
