import { useState } from 'react';

export default function LoginForm({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if(!username) errs.username = 'Username is required';
    else if(!/^\w{3,20}$/.test(username)) errs.username = 'Username must be 3-20 characters';

    if(!password) errs.password = 'Password is required';
    else if(password.length < 3 || password.length > 50) errs.password = 'Password must be 3-50 characters';
    
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if(Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    } else if(username === 'alaa' && password === '123'){
      onLogin(username);
    } else{
      setErrors({password: 'Invalid credentials'})
    }    
  };

  return(
  <main className="h-screen flex justify-center items-center bg-blue-200">
    <section>
      <div className="flex flex-col w-96 bg-white rounded-md shadow-md shadow-blue-600 p-2 h-96 justify-evenly items-center">
        <i className="fa fa-user-circle fa-5x text-blue-700"></i>
        <h2 className="font-bold text-2xl text-gray-500">User Log in</h2>
        <form className="space-y-4 w-full items-center flex flex-col" onSubmit={handleSubmit}>
          <div className="w-full">
            <input type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="username" className="w-full border-0 rounded-md p-2 focus:border-blue-400 focus:border-2" />
            {errors.username && <p className="text-red-500 text-sm">{errors.username}</p>}
          </div>
          <div className="w-full">
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="password" className="w-full border-0 rounded-md p-2 focus:border-blue-400 focus:border-2" />
            {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
          </div>
          <button className="bg-blue-700 text-white w-1/2 rounded-md p-2 hover:bg-blue-700/80">Log In</button>
        </form>
      </div>
    </section>
  </main>
  );

}