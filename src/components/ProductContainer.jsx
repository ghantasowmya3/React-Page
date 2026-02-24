import React, { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import ProductSkeleton from "./ProductSkeleton";

const ProductContainer = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Closure to track fetch attempts
  const fetchCounter = (() => {
    let attempts = 0;
    return {
      increment: () => ++attempts,
      getAttempts: () => attempts,
    };
  })();

  const fetchProducts = async () => {
    fetchCounter.increment();
    setLoading(true);
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
      console.log("Fetch attempts:", fetchCounter.getAttempts());
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center gap-6">
      <h1 className="text-3xl font-bold mb-6">Product Listing Page</h1>
      <button
        onClick={fetchProducts}
        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition mb-6"
      >
        Refresh Products
      </button>
      <div className="flex flex-wrap gap-6 justify-center">
        {loading
          ? Array.from({ length: 6 }).map((_, idx) => <ProductSkeleton key={idx} />)
          : products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  );
};

export default ProductContainer;