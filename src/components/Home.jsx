import React from "react";
import { Link } from "react-router-dom";

const Home = () => (
  <div className="p-6 text-center">
    <h2 className="text-2xl font-bold mb-4">Welcome to Our SPA</h2>
    <nav className="flex justify-center gap-4">
      <Link to="/products" className="text-blue-500 hover:underline">Products</Link>
      <Link to="/contact" className="text-blue-500 hover:underline">Contact</Link>
    </nav>
  </div>
);

export default Home;