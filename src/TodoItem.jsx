
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="flex items-center justify-between p-2 border-b">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className={todo.completed ? 'line-through' : ''}>{todo.title}</span>
      </div>
      <button
        onClick={() => onDelete(todo.id)}
        className="delete text-red-500 p-2 rounded-md hover:bg-red-500/80 hover:text-white"
      >
        delete
      </button>
    </div>
  );
}

export default TodoItem;