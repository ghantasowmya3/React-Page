import React, { useState } from "react";
import FeedbackForm from "./FeedbackForm";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (data) => {
    console.log("Feedback submitted:", data);
    setSubmitted(true);
  };

  return (
    <div className="p-6 flex flex-col items-center gap-6">
      <h2 className="text-2xl font-bold">Contact Us</h2>
      {submitted ? (
        <p className="text-green-600 font-semibold">Thank you for your feedback!</p>
      ) : (
        <FeedbackForm onSubmit={handleSubmit} />
      )}
    </div>
  );
};

export default Contact;