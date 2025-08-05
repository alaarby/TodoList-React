import './App.css';
import Loading from './Loading.jsx';
import LoginForm from './LoginForm.jsx';
import TodoApp from './TodoApp.jsx';
import { useEffect, useState } from 'react';

function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')) || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  if (user) {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  } else {
    setLoading(false);
  }
}, [user]);

  const handleLogin = (userName) => {
    const newUser = {userName};
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    setLoading(true);
  };
  
  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setLoading(true);
  };

  if (loading) return <Loading />;
  if (!user) return <LoginForm onLogin={handleLogin} />;
  
  return (
    <TodoApp user={user} onLogout={handleLogout} />
  );
}

export default App;
