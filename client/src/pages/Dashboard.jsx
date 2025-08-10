import { useEffect, useState } from "react";
import axios from "axios";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";

export default function Dashboard({ token, setToken }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  const [error, setError] = useState("");

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
      setLoading(false);
    } catch (err) {
      setError("Failed to fetch tasks");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  // Handle task add/update
  const onTaskSaved = () => {
    setEditingTask(null);
    fetchTasks();
  };

  // Handle delete task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchTasks();
    } catch {
      setError("Failed to delete task");
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Your Tasks</h2>
        <button className="btn btn-danger btn-sm" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-2">Loading tasks...</p>
        </div>
      ) : (
        <>
          <div className="mb-4">
            <TaskForm
              token={token}
              editingTask={editingTask}
              onTaskSaved={onTaskSaved}
              onCancel={() => setEditingTask(null)}
            />
          </div>

          <ul className="list-group">
            {tasks.map((task) => (
              <li
                key={task._id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <TaskItem
                  task={task}
                  onEdit={() => setEditingTask(task)}
                  onDelete={() => deleteTask(task._id)}
                />
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
