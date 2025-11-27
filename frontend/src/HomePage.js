import React from 'react';
import './App.css';

function HomePage({ onGenuineClick, onUncomfortableClick }) {
  return (
    <div className="App">
      <h1>Hello, Human!</h1>
      <p>Welcome to my educational portal, here we are learning about Accountability and what a genuine apology actually involves.<br>
      </br>Before we start, heres a video that I found to be extremely relevant and aligns with my experience of you:</p>
      
      {/* YouTube Video Embed - Responsive */}
      <div className="video-container">
        <iframe 
          width="560" 
          height="315" 
          src="https://www.youtube.com/embed/axA2zfeHhqE?si=E4h5uayH7dHY8jVG&amp;controls=0" 
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          referrerPolicy="strict-origin-when-cross-origin" 
          allowFullScreen>
        </iframe>
      </div>
      
      <p>It would make me happy if you watched it till the end.</p>
      <div className="button-container">
        <button onClick={onGenuineClick}>
          I am sorry
        </button>
        <button onClick={onUncomfortableClick}>
          I feel too uncomfortable
        </button>
      </div>
    </div>
  );
}

export default HomePage;
