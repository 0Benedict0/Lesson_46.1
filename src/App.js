import React from 'react';
import Login from './components/Login';
import Register from './components/Register';

function App() {
  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>Redux Toolkit — Async Demo</h1>
      <div style={{ display: 'flex', gap: 40 }}>
        <Register />
        <Login />
      </div>
    </div>
  );
}

export default App;