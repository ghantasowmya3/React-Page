import React from "react";

const Reviews = () => {
  return (
    <div className="mt-4 p-4 bg-gray-100 w-80 rounded shadow">
      <h3 className="font-bold text-lg mb-2">Product Reviews</h3>
      <ul className="list-disc pl-5">
        <li>Great product, very satisfied!</li>
        <li>Could be better in quality.</li>
        <li>Excellent value for money.</li>
      </ul>
    </div>
  );
};

export default Reviews;