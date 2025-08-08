import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  return (
    <div style={{ marginTop: 80, textAlign: 'center' }}>
      <h1 style={{ color: '#ff9800', fontWeight: 900, fontFamily: 'Pacifico, Montserrat, cursive' }}>
        Welcome to GoGrabber
      </h1>
      <h3 style={{ color: '#ff7043', marginTop: 10, fontWeight: 400 }}>
        The Foody Self-Checkout QR Shopping Experience
      </h3>
      <p style={{ color: '#ff9800', fontSize: '1.15rem', marginTop: 30, marginBottom: 40 }}>
        Scan your favorite snacks, meals, and groceries.<br />
        Skip the queue, pay instantly, and enjoy your food!
      </p>
      <div style={{ marginTop: 30 }}>
        <button onClick={() => navigate('/login')}>Login</button>
        <button style={{ marginLeft: 20 }} onClick={() => navigate('/register')}>Register</button>
      </div>
    </div>
  );
};

export default Home;
