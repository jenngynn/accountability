import React, { useState, useEffect } from 'react';
import './App.css';
import './No.css';

function No() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/message.txt')
      .then(response => response.text())
      .then(text => setMessage(text))
      .catch(err => console.error('Error loading message:', err));
  }, []);

  return (
    <div className='journal'>
      <p style={{ whiteSpace: 'pre-line' }}>
        {message}
      </p>
    </div>
  );
}

export default No;
