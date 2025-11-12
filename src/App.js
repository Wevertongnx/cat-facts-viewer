import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [fact, setFact] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchCatFact = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://catfact.ninja/fact');
      const data = await response.json();
      setFact(data.fact);
    } catch (error) {
      setFact('Oops! Something went wrong 😿');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCatFact();
  }, []);

  return (
    <div className="container">
      <h1>🐱 Cat Facts Viewer</h1>
      <div className="card">
        {loading ? <p>Loading... 😺</p> : <p>🐾 Did you know?<br />{fact}</p>}
      </div>
      <button onClick={fetchCatFact}>Get Another Fact</button>
    </div>
  );
}

export default App;
