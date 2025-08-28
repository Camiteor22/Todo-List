import PropTypes from "prop-types";

function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        aria-label={`Marcar tarea como ${todo.completed ? 'pendiente' : 'completada'}`}
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />
      <span>{todo.text}</span>
      <button 
        onClick={() => deleteTodo(todo.id)}
        className="delete-btn"
        title="Eliminar tarea"
        aria-label={`Eliminar tarea: ${todo.text}`}
      >
        🗑️
      </button>
    </li>
  );
}

TodoItem.propTypes = {
  todo: PropTypes.shape({
    id: PropTypes.number.isRequired,
    text: PropTypes.string.isRequired,
    completed: PropTypes.bool.isRequired,
  }).isRequired,
  toggleTodo: PropTypes.func.isRequired,
  deleteTodo: PropTypes.func.isRequired,
};

export default TodoItem;
