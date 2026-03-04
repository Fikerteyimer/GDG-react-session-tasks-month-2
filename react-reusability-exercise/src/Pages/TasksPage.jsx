import React from "react";
import ListPage from "../Components/ListPage";

export default function TasksPage() {
  const fakeTasks = () => [
    { id: 1, text: "Buy groceries", description: "pending" },
    { id: 2, text: "Finish report", description: "in-progress" },
    { id: 3, text: "Call mom", description: "completed" },
    { id: 4, text: "Pay bills", description: "pending" },
    { id: 5, text: "Schedule meeting", description: "pending" },
    { id: 6, text: "Book dentist", description: "completed" },
  ];

  return (
    <ListPage
      title="My Task List"
      loadingText="Loading your tasks..."
      errorText="Failed to load tasks"
      fetchData={fakeTasks}
      delay={1000}
    />
  );
}