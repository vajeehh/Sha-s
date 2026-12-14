
import { BrowserRouter, Routes, Route } from "react-router-dom";

import CustomerLayout from "./layouts/CustomerLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import Shop from "./pages/Shop";
import Contact from "./pages/Contact";
import ProductDetails from "./pages/ProductDetails";

import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

import OwnerDashboard from "./admin/OwnerDashboard";
import ProtectedRoute from "./admin/ProtectedRoute";

import { CartProvider } from "./context/CartContext";
import CustomerLogin from "./pages/CustomerLogin";
import CustomerRegister from "./pages/CustomerRegister";
import MyOrders from "./pages/MyOrders";


function App() {
  return (
    <BrowserRouter>
      <CartProvider>

        <Routes>

          {/* Shared Customer Layout */}
          <Route element={<CustomerLayout />}>

            {/* Home */}
            <Route path="/" element={<Home />} />

            {/* Shop */}
            <Route path="/shop" element={<Shop />} />
            {/* Product Details */}
            <Route
              path="/product/:id"
              element={<ProductDetails />}
            />
            {/* About */}
            <Route path="/about" element={<About />} />

            {/* Contact */}
            <Route path="/contact" element={<Contact />} />




            {/* Cart */}
            <Route path="/cart" element={<Cart />} />

            {/* Checkout */}
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/login" element={<CustomerLogin />} />
            <Route path="/register" element={<CustomerRegister />} />
            <Route path="/my-orders" element={<MyOrders />} />


            
          </Route>

          {/* Owner Dashboard - Separate Layout */}
          <Route
            path="/owner/dashboard"
            element={
              <ProtectedRoute>
                <OwnerDashboard />
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route
            path="*"
            element={
              <div className="min-h-screen flex items-center justify-center text-center p-10">
                <div>
                  <h1 className="text-4xl font-bold">
                    404 - Page Not Found
                  </h1>

                  <p className="mt-4">
                    The page you are looking for does not exist.
                  </p>
                </div>
              </div>
            }
          />

        </Routes>

      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
