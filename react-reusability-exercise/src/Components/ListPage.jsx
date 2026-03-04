// src/Components/ListPage.jsx
import React, { useState, useEffect } from "react";
import Loading from "./Loading";
import ErrorBox from "./ErrorBox";
import CardItem from "./CardItem";

export default function ListPage({ title, loadingText, errorText, fetchData, delay }) {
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

  if (loading) return <Loading text={loadingText} />;
  if (error) return <ErrorBox text={error} />;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2 mb-6">
        {title}
      </h1>

      <ul className="space-y-3">
        {items.map((item) => (
          <CardItem key={item.id} text={item.text} description={item.description} />
        ))}
      </ul>
    </div>
  );
}