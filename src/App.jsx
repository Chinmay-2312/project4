import { useState } from "react";
import TaskApp from "./components/TaskApp";
import NotesApp from "./components/NotesApp";

function App() {
  const [page, setPage] = useState("tasks");

  return (
    <div>
      <h1>My Organizer</h1>

      <button onClick={() => setPage("tasks")}>
        To-Do App
      </button>

      <button onClick={() => setPage("notes")}>
        Notes App
      </button>

      {page === "tasks" ? <TaskApp /> : <NotesApp />}
    </div>
  );
}

export default App;