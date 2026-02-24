// main.jsx

import React from "react";
import ReactDOM from "react-dom/client";
import AppRouter from "./components/AppRouter";
import "./index.css"; // Tailwind CSS file
import Signin from "./components/Signin";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
   <App/>
  </React.StrictMode>
);