import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <header className="App-header">
        <h1>🚀 Welcome to My React App</h1>
        <p>This is a custom starter template.</p>
        <button onClick={() => setCount(count + 1)}>
          You clicked {count} times
        </button>
        <p>
          Explore React and start building something amazing!
        </p>
      </header>
    </div>
  );
}

export default App;