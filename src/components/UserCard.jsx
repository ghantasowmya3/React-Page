import React from "react";

const UserCard = ({ user }) => {
  const { name, email, role } = user;

  return (
    <div className="bg-white shadow-md rounded-lg p-4 w-64 text-center">
      <h2 className="text-xl font-semibold">{name}</h2>
      <p className="text-gray-600">{email}</p>
      <p className="text-gray-500 italic">{role}</p>
    </div>
  );
};

export default UserCard;