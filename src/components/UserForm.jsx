import React, { useState, useRef } from "react";
import styles from "./UserForm.module.css";

const UserForm = ({ onAddUser }) => {
  // Controlled input
  const [name, setName] = useState("");

  // Uncontrolled input
  const emailRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = emailRef.current.value;
    if (!name || !email) return;

    onAddUser({ name, email });
    setName(""); // reset controlled input
    emailRef.current.value = ""; // reset uncontrolled input
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-100 p-4 rounded-md flex flex-col gap-3 w-80"
    >
      <label className="font-medium">Name (Controlled):</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <label className="font-medium">Email (Uncontrolled):</label>
      <input
        type="email"
        ref={emailRef}
        className={`border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 ${styles.uncontrolledInput}`}
      />

      <button
        type="submit"
        className="bg-blue-500 text-white rounded py-2 hover:bg-blue-600 transition"
      >
        Add User
      </button>
    </form>
  );
};

export default UserForm;