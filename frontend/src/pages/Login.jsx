import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    fetch('http://127.0.0.1:5000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    })
    .then(res => {
      if (res.ok) return res.json();
      alert("Pogrešni podaci!");
    })
    .then(data => {
      if (data) {
        localStorage.setItem('isAdmin', 'true');
        window.location.href = '/admin'; 
      }
    });
  };

  return (
    <div className="max-w-md mx-auto py-20">
      <form onSubmit={handleLogin} className="bg-white dark:bg-slate-900 p-10 rounded-3xl shadow-2xl border dark:border-slate-800 text-center">
        <h2 className="text-2xl font-black mb-6 dark:text-white text-center">Admin Prijava</h2>
        <input type="text" placeholder="Korisničko ime" className="w-full p-3 mb-4 rounded-xl border dark:bg-slate-800 dark:text-white" onChange={e => setUsername(e.target.value)} />
        <input type="password" placeholder="Lozinka" className="w-full p-3 mb-6 rounded-xl border dark:bg-slate-800 dark:text-white" onChange={e => setPassword(e.target.value)} />
        <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all">Uloguj se</button>
      </form>
    </div>
  );
};

export default Login;