import { useState } from 'react';
import TodoItem from './TodoItem.jsx';

const todoList = [
  {
    "userId": 1,
    "id": 1,
    "title": "delectus aut autem",
    "completed": false
  },
  {
    "userId": 1,
    "id": 2,
    "title": "quis ut nam facilis et officia qui",
    "completed": false
  },
  {
    "userId": 1,
    "id": 3,
    "title": "fugiat veniam minus",
    "completed": false
  },
  {
    "userId": 1,
    "id": 4,
    "title": "et porro tempora",
    "completed": true
  },
  {
    "userId": 1,
    "id": 5,
    "title": "laboriosam mollitia et enim quasi adipisci quia provident illum",
    "completed": false
  },
  {
    "userId": 1,
    "id": 6,
    "title": "qui ullam ratione quibusdam voluptatem quia omnis",
    "completed": false
  },
  {
    "userId": 1,
    "id": 7,
    "title": "illo expedita consequatur quia in",
    "completed": false
  },
  {
    "userId": 1,
    "id": 8,
    "title": "quo adipisci enim quam ut ab",
    "completed": true
  },
  {
    "userId": 1,
    "id": 9,
    "title": "molestiae perspiciatis ipsa",
    "completed": false
  },
  {
    "userId": 1,
    "id": 10,
    "title": "illo est ratione doloremque quia maiores aut",
    "completed": true
  }
]

export default function TodoApp({user, onLogout}) {
  const[todos, setTodos] = useState(todoList);
  const[filter, setFilter] = useState('all');
  const[newTodo, setNewTodo] = useState('');

  const filteredTodos = todos.filter(todo => {
    if(filter === 'completed') return todo.completed;
    if(filter === 'active') return !todo.completed;
    return true;
  });

  const addTodo = (e) => {
    

    if (newTodo.trim()) {
      const todo = {
      id: Date.now(),
      title: newTodo.trim(),
      completed: false
    };
      setTodos([todo, ...todos]);
      console.log(`Todo added: ${todo.title}`);
    }

    setNewTodo('');
    
    e.preventDefault();
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? {...todo, completed: !todo.completed} : todo
    ));
    console.log(`Todo with id ${id} toggled`);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
    console.log(`Todo with id ${id} deleted`);
  };

  return(
    <main className="flex justify-center bg-blue-200 min-h-screen p-6">
      <div className="bg-blue-300/50 p-6 rounded shadow-blue-300 drop-shadow-xl w-3/5">
        <section className="mb-4 relative">
          <h1 className="text-2xl font-bold text-center">Hello, {user.username}</h1>
          <button onClick={onLogout} className="bg-red-500 absolute right-0 top-0 rounded-md text-white p-2 m-4 hover:bg-red-500/80">
            Logout <i className="fa-solid fa-right-from-bracket"></i>
          </button>
        </section>

        <form onSubmit={addTodo} className="flex mb-4">
          <input value={newTodo} onChange={(e) => setNewTodo(e.target.value)} placeholder="Add new task"
            className="flex-1 border-1 border-blue-300 rounded-l-md outline-0 p-2 focus:border-2 focus:border-blue-400" />
          <button className="bg-green-500 text-white px-4 rounded-r-md">Add</button>
        </form>

        <div className="flex gap-2 mb-4">
          {['all', 'active', 'completed'].map(type => (
            <button key={type} onClick={() => setFilter(type)} className="filter-btn cursor-pointer">
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        <div className="flex flex-col">
  {filteredTodos.map(todo => (
    <TodoItem
      key={todo.id}
      todo={todo}
      onToggle={toggleTodo}
      onDelete={deleteTodo}
    />
  ))}
</div>
      </div>
    </main>
  )
}