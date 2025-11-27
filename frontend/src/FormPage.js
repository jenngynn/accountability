import React, { useState } from 'react';
import axios from 'axios';
import API_BASE_URL from './config';

import './App.css';

function FormPage({ onBack, onSubmit }) {
  const [answer1, setAnswer1] = useState('');
  const [answer2, setAnswer2] = useState('');
  const [inputText, setInputText] = useState('');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
        const response = await axios.post(`${API_BASE_URL}/api/apologies`, {
        whatDidYouDoWrong: answer1,
        howDidItAffectOthers: answer2,
        additionalThoughts: inputText
      });
      
      console.log('Apology saved:', response.data);
      
      // Navigate to completed page
      if (onSubmit) {
        onSubmit();
      }
    } catch (error) {
      console.error('Error saving apology:', error);
      setError('Failed to save your responses. Please try again.');
      setIsSubmitting(false);
    }
  }

  return (
    <div className="App">
      <h1>Reflection Questions</h1>
      <p> Please demonstrate your understanding of the underlying issues that exist in this relationship. Please be specific and include examples where relevant.</p>
      
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '20px' }}>
          <label>
            <h3>Question 1: What did you do wrong?</h3>
            <textarea
              value={answer1}
              onChange={(e) => setAnswer1(e.target.value)}
              placeholder="Your answer here..."
              rows="4"
              style={{ width: '100%', maxWidth: '600px', padding: '10px' }}
            />
          </label>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label>
            <h3>Question 2: How did your actions affect others?</h3>
            <textarea
              value={answer2}
              onChange={(e) => setAnswer2(e.target.value)}
              placeholder="Your answer here..."
              rows="4"
              style={{ width: '100%', maxWidth: '600px', padding: '10px' }}
            />
          </label>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label>
            <h3>Additional thoughts or apology:</h3>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Write your apology or additional thoughts here..."
              rows="6"
              style={{ width: '100%', maxWidth: '600px', padding: '10px' }}
            />
          </label>
        </div>

        <div className="button-container">
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
          <button type="button" onClick={onBack}>Back</button>
        </div>
      </form>
    </div>
  );
}

export default FormPage;
