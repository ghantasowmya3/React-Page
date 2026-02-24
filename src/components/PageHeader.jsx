import React from "react";

const PageHeader = ({ title, subtitle }) => {
  return (
    <header className="bg-blue-500 text-white p-4 rounded-md text-center">
      <h1 className="text-2xl font-bold">{title}</h1>
      {subtitle && <p className="text-sm">{subtitle}</p>}
    </header>
  );
};

export default PageHeader;