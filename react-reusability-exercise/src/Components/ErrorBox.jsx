// src/Components/ErrorBox.jsx
import React from "react";

export default function ErrorBox({ text }) {
  return (
    <div className="p-6 m-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded">
      <p className="font-bold">Error</p>
      <p>{text}</p>
    </div>
  );
}