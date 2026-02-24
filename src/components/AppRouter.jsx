import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./Home";
import Products from "./Products";
import ProductDetails from "./ProductDetails";
import Reviews from "./Reviews";
import Contact from "./Contact";
import ProtectedRoute from "./ProtectedRoute";

const AppRouter = () => {
  // Simulated login state
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginToggle = () => setIsLoggedIn((prev) => !prev);

  return (
    <Router>
      <div className="bg-gray-50 min-h-screen">
        <header className="bg-blue-500 p-4 text-white flex justify-between items-center">
          <h1 className="font-bold text-xl">SPA Example</h1>
          <button
            onClick={handleLoginToggle}
            className="bg-white text-blue-500 px-3 py-1 rounded hover:bg-gray-100 transition"
          >
            {isLoggedIn ? "Logout" : "Login"}
          </button>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />}/>
          <Route path="/products/:id" element={<ProductDetails />}>
            <Route path="reviews" element={<Reviews />} /> {/* nested route */}
          </Route>
          <Route
            path="/contact"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Contact />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
};

export default AppRouter;