import React, { useEffect, useState } from "react";
import { useParams, Link, Outlet } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProduct();
  }, [id]);

  if (!product) return <p className="text-center mt-6">Loading product...</p>;

  return (
    <div className="p-6 flex flex-col items-center gap-4">
      <img src={product.thumbnail} alt={product.title} className="w-64 h-64 object-cover rounded"/>
      <h2 className="text-2xl font-bold">{product.title}</h2>
      <p className="text-gray-700">{product.description}</p>
      <p className="text-blue-600 font-bold">${product.price}</p>

      <Link
        to="reviews"
        className="text-green-500 mt-2 underline hover:text-green-600"
      >
        See Reviews
      </Link>

      <Outlet /> {/* Nested route placeholder */}
    </div>
  );
};

export default ProductDetails;