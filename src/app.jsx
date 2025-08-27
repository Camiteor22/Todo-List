import { useState } from "react";
import TodoForm from "./componets/TodoForm";
import TodoList from "./componets/TodoList";

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all"); // all, active, completed
  const [showStats, setShowStats] = useState(true);

  // Agregar tarea
  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text, completed: false };
    setTodos([...todos, newTodo]);
  };

  // Marcar tarea como completada
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Eliminar tarea
  const deleteTodo = (id) => {
    if (window.confirm("¿Seguro que deseas eliminar esta tarea?")) {
      setTodos(todos.filter((todo) => todo.id !== id));
    }
  };

  // Filtrar tareas según el filtro seleccionado
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true; // "all"
  });

  // Estadísticas
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div className="container">
      <h1>Todo List</h1>

      <TodoForm addTodo={addTodo} />

      {/* Filtros */}
      <div className="filters">
        <button 
          className={filter === "all" ? "active" : ""} 
          onClick={() => setFilter("all")}
        >
          Todas
        </button>
        <button 
          className={filter === "active" ? "active" : ""} 
          onClick={() => setFilter("active")}
        >
          Pendientes
        </button>
        <button 
          className={filter === "completed" ? "active" : ""} 
          onClick={() => setFilter("completed")}
        >
          Completadas
        </button>
      </div>

      <TodoList todos={filteredTodos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />

      <div className="stats">
        <p>Total: {total}</p>
        <p>Pendientes: {pending}</p>
        <p>Completadas: {completed}</p>
      </div>
    </div>
  );
}

export default App;
