import React from "react";

const Header = ({ title }) => (
  <header className="bg-blue-500 text-white p-4 text-center rounded">
    <h1 className="text-2xl font-bold">{title}</h1>
  </header>
);

export default Header;