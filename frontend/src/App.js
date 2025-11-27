import React, { useState } from 'react';
import './App.css';
import HomePage from './HomePage';
import FormPage from './FormPage';
import No from './No';
import CompletedApology from './CompletedApology';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleGenuineClick = (e) => {
    e.preventDefault();
    setCurrentPage('form');
  }

  const handleUncomfortableClick = (e) => {
    e.preventDefault();
    setCurrentPage('no');
  }

  const handleBackToHome = () => {
    setCurrentPage('home');
  }

  const handleFormSubmit = () => {
    setCurrentPage('completed');
  }

  return (
    <>
      {currentPage === 'home' ? (
        <HomePage 
          onGenuineClick={handleGenuineClick}
          onUncomfortableClick={handleUncomfortableClick}
        />
      ) : currentPage === 'form' ? (
        <FormPage onBack={handleBackToHome} onSubmit={handleFormSubmit} />
      ) : currentPage === 'completed' ? (
        <CompletedApology />
      ) : (
        <No />
      )}
    </>
  );
}

export default App;