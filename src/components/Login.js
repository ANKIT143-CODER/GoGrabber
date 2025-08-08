import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = ({ setUser }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/items/login', { username, password });
      setUser(res.data);
      setUsername('');
      setPassword('');
      navigate('/app');
    } catch (err) {
      setError(
        err.response?.data?.message
          ? err.response.data.message
          : 'Invalid username or password'
      );
    }
  };

  return (
    <div className="login-form" style={{ maxWidth: 400, margin: '40px auto', background: '#f9f9f9', padding: 24, borderRadius: 8 }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username:</label>
          <input value={username} onChange={e => setUsername(e.target.value)} required />
        </div>
        <div>
          <label>Password:</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        <button type="submit" style={{ width: '100%' }}>Login</button>
      </form>
      {error && <p className="error">{error}</p>}
      <div style={{ marginTop: 16, fontSize: 13, color: '#888' }}>
        <div>Demo Admin: <b>admin / admin123</b></div>
        <div>Demo User: <b>user / user123</b></div>
      </div>
    </div>
  );
};

export default Login;
