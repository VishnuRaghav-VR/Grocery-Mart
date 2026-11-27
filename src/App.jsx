import Navbar from "./components/Navbar/Navbar";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home/Home";
import Search from "./pages/Search/Search";
import Shop_Category from "./pages/Shop/Shop_Category";
import "./App.css";
import Top_Head from "./components/Top_Head/Top_Head";

function App() {
  const { pathname } = useLocation();

  return (
    <>
      {pathname === "/" && (
        <Top_Head />
      )}

      {pathname !== "/search" && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/shop/:categorySlug" element={<Shop_Category />} />
          <Route path="/cart" element={<h1>Cart</h1>} />
          <Route path="/offers" element={<h1>Offers</h1>} />
          <Route path="/about" element={<h1>About Us</h1>} />
          <Route path="/contact" element={<h1>Contact</h1>} />
          <Route path="*" element={<h1>Page Not Found</h1>} />
        </Routes>
      </main>
    </>
  );
}

export default App;
