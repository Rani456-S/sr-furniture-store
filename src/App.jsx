import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Category from "./pages/Category";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import AdminLogin from "./pages/AdminLogin";
import AdminReport from "./pages/AdminReport";
import SearchResults from "./pages/SeachResults";

import { CartProvider } from "./context/CartContext";
import { AdminProvider } from "./context/AdminContext";


function App() {
  return (
   <AdminProvider>   
    <CartProvider>
      <BrowserRouter>
        <Navbar /> {/* ✅ THIS WAS MISSING */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/:name" element={<Category />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/report" element={<AdminReport />} />
          <Route path="/search" element={<SearchResults/>} />
          
        </Routes>
      </BrowserRouter>
    </CartProvider>
  </AdminProvider>
  );
}

export default App;
