import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products");
        const data = await res.json();
        setProducts(data.products);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <p className="text-center mt-6">Loading products...</p>;

  return (
    <div className="p-6 flex flex-wrap gap-6 justify-center">
      {products.map((p) => (
        <Link
          key={p.id}
          to={`/products/${p.id}`}
          className="bg-white p-4 shadow-md rounded w-64 hover:shadow-lg transition"
        >
          <img src={p.thumbnail} alt={p.title} className="w-full h-40 object-cover mb-2 rounded"/>
          <h3 className="font-semibold text-lg">{p.title}</h3>
          <p className="text-blue-600 font-bold">${p.price}</p>
        </Link>
      ))}
    </div>
  );
};

export default Products;