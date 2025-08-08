import React, { useState } from 'react';
import QRScanner from './components/QRScanner';
import AddItemForm from './components/AddItemForm';
import Login from './components/Login';
import PaymentPage from './components/PaymentPage';
import Register from './components/Register';
import Home from './components/Home';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  const [showScanner, setShowScanner] = useState(true);
  const [user, setUser] = useState(null);
  const [scannedItems, setScannedItems] = useState([]);

  const handleLogout = () => setUser(null);

  return (
    <Router>
      <div className="App">
        <div className="header">
          <div className="header-title">GoGrabber</div>
          <div className="header-sub">Happy Shopping!</div>
        </div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={
            <div>
              <Login setUser={setUser} />
            </div>
          } />
          <Route path="/register" element={<Register />} />
          <Route path="/app" element={
            user ? (
              <>
                <div style={{ textAlign: 'right', marginBottom: 10 }}>
                  <span>Logged in as <b>{user.username}</b> ({user.role})</span>
                  <button style={{ marginLeft: 10 }} onClick={handleLogout}>Logout</button>
                </div>
                <div className="tabs">
                  {user.role === 'admin' && (
                    <button 
                      onClick={() => setShowScanner(false)}
                      className={!showScanner ? 'active' : ''}
                    >
                      Add Products
                    </button>
                  )}
                </div>
                {showScanner 
                  ? <QRScanner 
                      scannedItems={scannedItems} 
                      setScannedItems={setScannedItems} 
                      user={user}
                    /> 
                  : (user.role === 'admin' ? <AddItemForm /> : null)
                }
              </>
            ) : (
              <Home />
            )
          } />
          <Route 
            path="/payment" 
            element={
              <PaymentPage 
                scannedItems={scannedItems} 
                setScannedItems={setScannedItems}
              />
            } 
          />
        </Routes>
        <div className="footer">
          GoGrabber &copy; {new Date().getFullYear()} &mdash; The ultimate foody self-checkout QR shopping experience.<br />
          Scan, shop, and enjoy your meal in seconds!
        </div>
      </div>
    </Router>
  );
}

export default App;