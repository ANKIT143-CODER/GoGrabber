import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PaymentPage = ({ scannedItems, setScannedItems }) => {
  const [paid, setPaid] = useState(false);
  const [billItems, setBillItems] = useState([]);
  const navigate = useNavigate();

  const total = (paid ? billItems : scannedItems).reduce((sum, item) => sum + item.price, 0);

  const handlePay = () => {
    setBillItems(scannedItems); // Save items for bill display
    setPaid(true);
    setScannedItems([]);
  };

  if (scannedItems.length === 0 && !paid) {
    // If user navigates here without items, redirect to scanner
    navigate('/');
    return null;
  }

  return (
    <div className="payment-page" style={{ maxWidth: 500, margin: '40px auto' }}>
      <h2 style={{ color: '#ff9800', fontWeight: 700 }}>GoGrabber Payment Gateway</h2>
      <h4 style={{ color: '#ff7043', marginBottom: 18, fontWeight: 400 }}>
        Checkout your delicious picks!
      </h4>
      {!paid ? (
        <>
          <h3>Bill</h3>
          <ul>
            {scannedItems.map((item, idx) => (
              <li key={idx}>
                {item.name} - ${item.price.toFixed(2)}
              </li>
            ))}
          </ul>
          <h3>Total: ${total.toFixed(2)}</h3>
          <button style={{ background: 'linear-gradient(90deg, #ff9800 60%, #ff7043 100%)', width: '100%' }} onClick={handlePay}>
            Pay Bill
          </button>
        </>
      ) : (
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ color: '#388e3c' }}>Payment Successful!</h3>
          <h4>Your Foodie Bill</h4>
          <ul>
            {billItems.map((item, idx) => (
              <li key={idx}>
                {item.name} - ${item.price.toFixed(2)}
              </li>
            ))}
          </ul>
          <h3>Total Paid: ${total.toFixed(2)}</h3>
          <button style={{ marginTop: 20 }} onClick={() => navigate('/')}>
            Back to Scanner
          </button>
        </div>
      )}
    </div>
  );
};

export default PaymentPage;
