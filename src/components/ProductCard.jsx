import React from "react";

const ProductCard = ({ product }) => {
  const { title, description, price, thumbnail } = product;

  return (
    <div className="bg-white shadow-md rounded-lg p-4 w-64 flex flex-col items-center">
      <img src={thumbnail} alt={title} className="w-32 h-32 object-cover rounded mb-2" />
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-gray-600 text-sm mb-1">{description}</p>
      <p className="text-blue-600 font-bold">${price}</p>
    </div>
  );
};

export default ProductCard;