import { useState, useEffect } from "react";
import axios from "axios";

export default function TaskForm({ token, editingTask, onTaskSaved, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  // When editingTask changes
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description || "");
    } else {
      setTitle("");
      setDescription("");
    }
  }, [editingTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (editingTask) {
        // Update task
        await axios.put(
          `http://localhost:5000/api/tasks/${editingTask._id}`,
          { title, description },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        // Add new task
        await axios.post(
          "http://localhost:5000/api/tasks",
          { title, description },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }
      onTaskSaved();
      setTitle("");
      setDescription("");
    } catch (err) {
      setError("Failed to save task");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h3>{editingTask ? "Edit Task" : "Add Task"}</h3>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      /><br />
      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      /><br />
      <button type="submit">{editingTask ? "Update" : "Add"}</button>
      {editingTask && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
