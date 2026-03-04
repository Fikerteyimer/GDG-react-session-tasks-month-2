import React, { useState, useEffect } from "react";

function ListPage({ title, loadingText, errorText, fetchData, delay }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const data = fetchData();
        setItems(data);
        setLoading(false);
      } catch (err) {
        setError(errorText);
        setLoading(false);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [fetchData, delay, errorText]);

  if (loading) {
    return (
      <div className="text-center p-8">
        <p className="mt-4 text-gray-600 font-medium">{loadingText}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 m-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded">
        <p className="font-bold">Error</p>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2 mb-6">
        {title}
      </h1>

      <ul className="space-y-3">
        {items.map((item) => (
          <li
            key={item.id}
            className="p-4 border rounded-lg shadow-sm bg-white flex justify-between items-center"
          >
            <span className="text-lg text-gray-800">
              {item.text}
            </span>

            <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              {item.description}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListPage;