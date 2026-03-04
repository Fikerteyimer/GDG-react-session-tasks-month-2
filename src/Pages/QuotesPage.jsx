import React from "react";
import ListPage from "../Components/ListPage";

export default function QuotesPage() {
  const fakeQuotes = () => [
    { id: 101, text: "The best way to predict the future is to invent it.", description: "Alan Kay" },
    { id: 102, text: "Life is what happens when you're busy making other plans.", description: "John Lennon" },
    { id: 103, text: "Get busy living or get busy dying.", description: "Stephen King" },
    { id: 104, text: "You only live once, but if you do it right, once is enough.", description: "Mae West" },
    { id: 105, text: "The only way to do great work is to love what you do.", description: "Steve Jobs" },
    { id: 106, text: "Simplicity is the ultimate sophistication.", description: "Leonardo da Vinci" },
  ];

  return (
    <ListPage
      title="Inspirational Quotes"
      loadingText="Loading inspirational quotes..."
      errorText="Failed to load quotes"
      fetchData={fakeQuotes}
      delay={1500}
    />
  );
}