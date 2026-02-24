import React, { useState } from "react";
import PageHeader from "./PageHeader";
import UserForm from "./UserForm";
import UserCard from "./UserCard";

const Dashboard = () => {
  const [users, setUsers] = useState([
    { name: "Jane Doe", email: "jane@example.com" },
  ]);

  const addUser = (user) => {
    setUsers((prev) => [...prev, user]);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center gap-6">
      <PageHeader title="User Dashboard" subtitle="Controlled vs Uncontrolled Inputs" />
      <UserForm onAddUser={addUser} />
      <div className="flex flex-wrap gap-4 justify-center mt-4">
        {users.map((user, index) => (
          <UserCard key={index} name={user.name} email={user.email} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;