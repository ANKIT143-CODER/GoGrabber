import React, { useState, useEffect, useRef } from 'react';
import Webcam from 'react-webcam';
import jsQR from 'jsqr';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const QRScanner = ({ scannedItems, setScannedItems, user }) => {
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState('');
  const webcamRef = useRef(null);
  const intervalRef = useRef(null);
  const navigate = useNavigate();

  // Handle scanning
  useEffect(() => {
    if (scanning) {
      intervalRef.current = setInterval(() => {
        captureAndScan();
      }, 500);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [scanning]);

  const captureAndScan = () => {
    if (!webcamRef.current) return;
    
    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) return;

    // Create an image element to process
    const image = new Image();
    image.src = imageSrc;
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imageData.data, imageData.width, imageData.height);
      
      if (code) {
        handleScan(code.data);
      }
    };
  };

  const handleScan = async (data) => {
    if (data) {
      try {
        // Trim whitespace and convert to string
        const qrValue = String(data).trim();
        console.log('Scanning QR:', qrValue); // Debug log

        const response = await axios.get(`http://localhost:5000/api/items/${encodeURIComponent(qrValue)}`);
        console.log('API Response:', response.data); // Debug log

        setScannedItems(prevItems => {
          if (!prevItems.some(item => item.qrCode === response.data.qrCode)) {
            return [...prevItems, response.data];
          }
          return prevItems;
        });
        setError('');
      } catch (err) {
        console.error('Scan Error:', err.response?.data || err.message);
        setError('Product not found. Scanned value: "' + data + '"');
        setTimeout(() => setError(''), 3000);
      }
    }
  };

  const total = scannedItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="scanner">
      <h1 style={{ marginBottom: 0 }}>GoGrabber Scanner</h1>
      <h4 style={{ color: '#ff7043', marginTop: 4, marginBottom: 18, fontWeight: 400 }}>
        Scan your food items and self-checkout in a snap!
      </h4>
      
      {scanning ? (
        <div>
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            videoConstraints={{ facingMode: 'environment' }}
            style={{ width: '100%', maxWidth: '500px', margin: '0 auto' }}
          />
          <button onClick={() => setScanning(false)}>Stop Scanning</button>
        </div>
      ) : (
        <button onClick={() => setScanning(true)}>Start Scanning</button>
      )}

      {error && <p className="error">{error}</p>}

      <div className="results">
        <h2>Scanned Items</h2>
        <ul>
          {scannedItems.map((item, index) => (
            <li key={index}>
              {item.name} - ${item.price.toFixed(2)}
              <button 
                onClick={() => setScannedItems(scannedItems.filter((_, i) => i !== index))}
                style={{ marginLeft: '10px', fontSize: '12px' }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
        <h3>Total: ${total.toFixed(2)}</h3>
        {scannedItems.length > 0 && (
          <>
            <button onClick={() => setScannedItems([])}>Clear All</button>
            {/* Buy Button */}
            <button 
              style={{ backgroundColor: '#2196f3', marginLeft: 10 }}
              onClick={() => navigate('/payment')}
            >
              Buy
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default QRScanner;