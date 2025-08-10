export default function TaskItem({ task, onEdit, onDelete }) {
  return (
    <li style={{ marginBottom: "10px", border: "1px solid gray", padding: "10px" }}>
      <h4>{task.title}</h4>
      {task.description && <p>{task.description}</p>}
      <button onClick={onEdit} style={{ marginRight: "10px" }}>Edit</button>
      <button onClick={onDelete}>Delete</button>
    </li>
  );
}
