import { useState } from "react";
import TodoForm from "./componets/TodoForm";
import TodoList from "./componets/TodoList";

function App() {
  // Cargar tareas desde localStorage al inicializar
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [filter, setFilter] = useState("all"); // all, active, completed
  const [showStats, setShowStats] = useState(true);

  // Función para guardar tareas en localStorage
  const saveTodosToStorage = (newTodos) => {
    localStorage.setItem('todos', JSON.stringify(newTodos));
  };

  // Agregar tarea
  const addTodo = (text) => {
    const newTodo = { id: Date.now(), text, completed: false };
    const newTodos = [...todos, newTodo];
    setTodos(newTodos);
    saveTodosToStorage(newTodos);
  };

  // Marcar tarea como completada
  const toggleTodo = (id) => {
    const newTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(newTodos);
    saveTodosToStorage(newTodos);
  };

  // Eliminar tarea
  const deleteTodo = (id) => {
    if (window.confirm("¿Seguro que deseas eliminar esta tarea?")) {
      const newTodos = todos.filter((todo) => todo.id !== id);
      setTodos(newTodos);
      saveTodosToStorage(newTodos);
    }
  };

  // Limpiar tareas completadas
  const clearCompleted = () => {
    if (window.confirm("¿Seguro que deseas eliminar todas las tareas completadas?")) {
      const newTodos = todos.filter((todo) => !todo.completed);
      setTodos(newTodos);
      saveTodosToStorage(newTodos);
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
      <p className="auto-save-info">💾 Las tareas se guardan automáticamente</p>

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
        {completed > 0 && (
          <button 
            onClick={clearCompleted}
            className="clear-completed-btn"
            title="Eliminar todas las tareas completadas"
          >
            🧹 Limpiar Completadas
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
