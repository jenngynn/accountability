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
    <div className="no-page">
      <div className="journal">
        <h1>I don't think we are ready to be friends.</h1>
        <p>{message}</p>
      </div>
    </div>
  );
}

export default No;
