import React, { useState } from "react";
import SignInForm from "./SignInForm";
import SignUpForm from "./SignUpForm";

const AuthPage = () => {
  const [authMessage, setAuthMessage] = useState("");

  const handleAuth = (data) => {
    if (data.type === "signIn") {
      setAuthMessage(`Signed in as ${data.email}`);
    } else if (data.type === "signUp") {
      setAuthMessage(`Signed up as ${data.username} (${data.email})`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center gap-8 p-6">
      <div className="flex flex-wrap gap-8 justify-center">
        <SignInForm onAuth={handleAuth} />
        <SignUpForm onAuth={handleAuth} />
      </div>
      {authMessage && (
        <p className="text-center text-green-600 font-semibold mt-4">{authMessage}</p>
      )}
    </div>
  );
};

export default AuthPage;