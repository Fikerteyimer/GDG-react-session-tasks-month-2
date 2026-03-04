// src/Components/CardItem.jsx
import React from "react";

export default function CardItem({ text, description }) {
  return (
    <li className="p-4 border rounded-lg shadow-sm bg-white flex justify-between items-center">
      <span className="text-lg text-gray-800">{text}</span>
      <span className="px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
        {description}
      </span>
    </li>
  );
}