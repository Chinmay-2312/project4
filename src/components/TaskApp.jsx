import { useState, useEffect } from "react";

// Component to display one task
function TaskItem({ task, onEdit, onDelete, onComplete }) {

    return (
        <div className="task">

            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onComplete(task.id)}
            />

            <div className="task-info">

                <span className={task.completed ? "done" : ""}>
                    {task.name}
                </span>

                <small>
                    Due: {task.date || "No date"} |
                    {task.completed ? " Completed" : " Pending"}
                </small>

            </div>

            <button onClick={() => onEdit(task.id)}>
                Edit
            </button>

            <button onClick={() => onDelete(task.id)}>
                Delete
            </button>

        </div>
    );
}


function TaskApp() {

    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem("tasks");
        return saved ? JSON.parse(saved) : [];
    });

    const [task, setTask] = useState("");
    const [date, setDate] = useState("");
    const [editId, setEditId] = useState(null);
    const [filter, setFilter] = useState("All");


    // Save tasks in Local Storage
    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);


    // Add or update a task
    function addTask(e) {

        e.preventDefault();

        if (task.trim() === "") {
            alert("Please enter a task");
            return;
        }

        if (editId !== null) {

            const updatedTasks = tasks.map((t) =>
                t.id === editId
                    ? { ...t, name: task, date: date }
                    : t
            );

            setTasks(updatedTasks);
            setEditId(null);

        } else {

            const newTask = {
                id: Date.now(),
                name: task,
                date: date,
                completed: false
            };

            setTasks([...tasks, newTask]);
        }

        setTask("");
        setDate("");
    }


    // Edit a task using find()
    function editTask(id) {

        const selectedTask = tasks.find((t) => t.id === id);

        if (selectedTask) {
            setTask(selectedTask.name);
            setDate(selectedTask.date);
            setEditId(selectedTask.id);
        }
    }


    // Delete a task
    function deleteTask(id) {

        setTasks(tasks.filter((t) => t.id !== id));

        if (editId === id) {
            setEditId(null);
            setTask("");
            setDate("");
        }
    }


    // Mark task as completed
    function completeTask(id) {

        const updatedTasks = tasks.map((t) =>
            t.id === id
                ? { ...t, completed: !t.completed }
                : t
        );

        setTasks(updatedTasks);
    }


    // Filter tasks
    const filteredTasks = tasks.filter((t) => {

        if (filter === "Completed") {
            return t.completed;
        }

        if (filter === "Pending") {
            return !t.completed;
        }

        return true;
    });


    return (

        <div>

            <h2>My To-Do List</h2>

            <p>Manage your daily activities here.</p>

            <form onSubmit={addTask}>

                <input
                    type="text"
                    placeholder="Enter your task"
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                />

                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />

                <button type="submit">
                    {editId !== null ? "Update Task" : "Add Task"}
                </button>

                {editId !== null && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditId(null);
                            setTask("");
                            setDate("");
                        }}
                    >
                        Cancel
                    </button>
                )}

            </form>


            <div className="filters">

                <button onClick={() => setFilter("All")}>
                    All
                </button>

                <button onClick={() => setFilter("Pending")}>
                    Pending
                </button>

                <button onClick={() => setFilter("Completed")}>
                    Completed
                </button>

            </div>


            <h3>Your Tasks</h3>

            <div className="task-list">

                {filteredTasks.length === 0 ? (

                    <p>No tasks available.</p>

                ) : (

                    filteredTasks.map((t) => (

                        <TaskItem
                            key={t.id}
                            task={t}
                            onEdit={editTask}
                            onDelete={deleteTask}
                            onComplete={completeTask}
                        />

                    ))

                )}

            </div>

        </div>
    );
}

export default TaskApp;