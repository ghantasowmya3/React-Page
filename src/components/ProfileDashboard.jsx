import React, { useState } from "react";

// ProfileCard Component
const ProfileCard = ({ user, onUpdateUser, onRemoveUser }) => {
  const { id, name, role, status } = user;

  const handleNameChange = (e) => {
    onUpdateUser(id, { ...user, name: e.target.value });
  };

  const handleRoleChange = (e) => {
    onUpdateUser(id, { ...user, role: e.target.value });
  };

  const toggleStatus = () => {
    onUpdateUser(id, { ...user, status: status === "Online" ? "Offline" : "Online" });
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 w-64 text-center flex flex-col gap-3">
      <input
        type="text"
        value={name}
        onChange={handleNameChange}
        className="border p-1 rounded text-center"
      />
      <input
        type="text"
        value={role}
        onChange={handleRoleChange}
        className="border p-1 rounded text-center"
      />
      <p>
        Status: <strong>{status}</strong>
      </p>
      <div className="flex justify-between gap-2">
        <button
          onClick={toggleStatus}
          className="flex-1 px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          {status === "Online" ? "Go Offline" : "Go Online"}
        </button>
        <button
          onClick={() => onRemoveUser(id)}
          className="flex-1 px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

// Main Component
const ProfileDashboard = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "Jane Doe", role: "Administrator", status: "Online" },
    { id: 2, name: "John Smith", role: "Editor", status: "Offline" },
  ]);

  const addUser = () => {
    const newId = users.length ? users[users.length - 1].id + 1 : 1;
    setUsers([...users, { id: newId, name: "New User", role: "User", status: "Offline" }]);
  };

  const updateUser = (id, updatedUser) => {
    setUsers(users.map((user) => (user.id === id ? updatedUser : user)));
  };

  const removeUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold mb-6">Interactive Profile Dashboard</h1>
      <button
        onClick={addUser}
        className="mb-6 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
      >
        Add User
      </button>
      <div className="flex flex-wrap gap-6 justify-center">
        {users.map((user) => (
          <ProfileCard
            key={user.id}
            user={user}
            onUpdateUser={updateUser}
            onRemoveUser={removeUser}
          />
        ))}
      </div>
    </div>
  );
};

export default ProfileDashboard;