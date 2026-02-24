import React, { useState } from "react";

const FeedbackForm = ({ onSubmit }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = "Name is required";
    if (!email.trim()) errs.email = "Email is required";
    if (!message.trim()) errs.message = "Message is required";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSubmit({ name, email, message });
    setName("");
    setEmail("");
    setMessage("");
    setErrors({});
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded shadow-md w-80 flex flex-col gap-4"
    >
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 rounded focus:ring-2 focus:ring-blue-400"
      />
      {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border p-2 rounded focus:ring-2 focus:ring-blue-400"
      />
      {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

      <textarea
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="border p-2 rounded focus:ring-2 focus:ring-blue-400"
      />
      {errors.message && <p className="text-red-500 text-sm">{errors.message}</p>}

      <button
        type="submit"
        className="bg-blue-500 text-white rounded py-2 hover:bg-blue-600 transition"
      >
        Submit
      </button>
    </form>
  );
};

export default FeedbackForm;