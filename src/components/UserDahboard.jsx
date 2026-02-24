import React from "react";
import Header from "./Header";
import UserCard from "./UserCard";

// Sample data (could come from a service/module)
const users = [
  { id: 1, name: "Jane Doe", email: "jane@example.com", role: "Administrator" },
  { id: 2, name: "John Smith", email: "john@example.com", role: "Editor" },
  { id: 3, name: "Alice Brown", email: "alice@example.com", role: "Viewer" },
];

const UserDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center gap-6">
      <Header title="User Information Dashboard" />
      <div className="flex flex-wrap gap-6 justify-center">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default UserDashboard;