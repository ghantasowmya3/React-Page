import React, { useState } from "react";

const SignInForm = ({ onAuth }) => {
  const [email, setEmail] = useState(""); // controlled input
  const [password, setPassword] = useState("");

  // Derived state: enable button only if inputs are not empty
  const isValid = email.trim() !== "" && password.trim() !== "";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) {
      onAuth({ email, type: "signIn" });
      setEmail("");
      setPassword("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-md p-6 flex flex-col gap-4 w-80"
    >
      <h2 className="text-xl font-bold text-center">Sign In</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        type="submit"
        disabled={!isValid}
        className={`py-2 rounded text-white ${
          isValid ? "bg-blue-500 hover:bg-blue-600" : "bg-gray-400 cursor-not-allowed"
        } transition`}
      >
        Sign In
      </button>
    </form>
  );
};

export default SignInForm;