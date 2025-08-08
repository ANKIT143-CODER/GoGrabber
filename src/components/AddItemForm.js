import React, { useState } from 'react';
import axios from 'axios';

const AddItemForm = () => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [qrCode, setQrCode] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/items', {
        name,
        price: parseFloat(price),
        qrCode
      });
      setMessage('Item added successfully!');
      setName('');
      setPrice('');
      setQrCode('');
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      setMessage('Error adding item: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="add-item-form">
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Product Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Price ($):</label>
          <input
            type="number"
            step="0.01"
            min="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>
        <div>
          <label>QR Code Value:</label>
          <input
            type="text"
            value={qrCode}
            onChange={(e) => setQrCode(e.target.value)}
            required
          />
        </div>
        <button type="submit">Add Product</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default AddItemForm;