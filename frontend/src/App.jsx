import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.error("Error loading tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    const taskData = { title, description };

    try {
      if (editId) {
        await axios.put(`${API_URL}/${editId}`, taskData);
      } else {
        await axios.post(API_URL, taskData);
      }

      setTitle("");
      setDescription("");
      setEditId(null);
      fetchTasks();
    } catch (error) {
      console.error("Error saving task:", error);
    }
  };

  const handleEdit = (task) => {
    setEditId(task._id);
    setTitle(task.title);
    setDescription(task.description || "");
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const toggleStatus = async (task) => {
    try {
      await axios.put(`${API_URL}/${task._id}`, {
        status: task.status === "Completed" ? "Pending" : "Completed"
      });
      fetchTasks();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <header>
        <h1>My To-Do List</h1>
        <p>Organize your day, one task at a time.</p>
      </header>

      <form className="task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Enter task description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">
          {editId ? "Update Task" : "Add Task"}
        </button>
      </form>

      <input
        className="search-input"
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="task-list">
        <h2>My Tasks ({filteredTasks.length})</h2>

        {filteredTasks.length === 0 ? (
          <p>No tasks found.</p>
        ) : (
          filteredTasks.map((task) => (
            <div className="task-card" key={task._id}>
              <div>
                <h3 className={task.status === "Completed" ? "completed" : ""}>
                  {task.title}
                </h3>
                <p>{task.description}</p>
                <span>{task.status}</span>
              </div>

              <div className="task-actions">
                <button onClick={() => toggleStatus(task)}>
                  {task.status === "Completed" ? "Undo" : "Complete"}
                </button>

                <button onClick={() => handleEdit(task)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(task._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;