
import { BrowserRouter, Routes, Route } from "react-router-dom";

import CustomerLayout from "./layouts/CustomerLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import Shop from "./pages/Shop";
import Contact from "./pages/Contact";
import Feedback from "./pages/Feedback";

import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

import OwnerDashboard from "./admin/OwnerDashboard";
import ProtectedRoute from "./admin/ProtectedRoute";

import { CartProvider } from "./context/CartContext";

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

            {/* About */}
            <Route path="/about" element={<About />} />

            {/* Contact */}
            <Route path="/contact" element={<Contact />} />

            {/* Feedback */}
            <Route path="/feedback" element={<Feedback />} />

            {/* Cart */}
            <Route path="/cart" element={<Cart />} />

            {/* Checkout */}
            <Route path="/checkout" element={<Checkout />} />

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
