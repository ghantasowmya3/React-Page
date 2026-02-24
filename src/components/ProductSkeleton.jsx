import React from "react";

const ProductSkeleton = () => {
  return (
    <div className="bg-gray-200 animate-pulse rounded-lg p-4 w-64 h-64 flex flex-col items-center gap-2">
      <div className="bg-gray-300 w-32 h-32 rounded mb-2"></div>
      <div className="bg-gray-300 w-40 h-4 rounded"></div>
      <div className="bg-gray-300 w-32 h-3 rounded"></div>
      <div className="bg-gray-300 w-20 h-4 rounded"></div>
    </div>
  );
};

export default ProductSkeleton;