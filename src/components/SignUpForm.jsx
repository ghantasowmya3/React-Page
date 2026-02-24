import React, { useState } from "react";

const SignUpForm = ({ onAuth }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Derived state: enable submit if all fields are filled
  const isValid = username.trim() !== "" && email.trim() !== "" && password.trim() !== "";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) {
      onAuth({ username, email, type: "signUp" });
      setUsername("");
      setEmail("");
      setPassword("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-md p-6 flex flex-col gap-4 w-80"
    >
      <h2 className="text-xl font-bold text-center">Sign Up</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
      />
      <button
        type="submit"
        disabled={!isValid}
        className={`py-2 rounded text-white ${
          isValid ? "bg-green-500 hover:bg-green-600" : "bg-gray-400 cursor-not-allowed"
        } transition`}
      >
        Sign Up
      </button>
    </form>
  );
};

export default SignUpForm;