import { useState } from 'react';

function App() {
  const [message, setMessage] = useState('');

  const handleLogin = () => {
    setMessage('Welcome to Vanguard Prep!');
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Hello Rishika</h1>

      <button onClick={handleLogin}>
        Login
      </button>

      {message && <p>{message}</p>}

      <h2>My First Git Branch Practice</h2>
    </div>
  );
}

export default App;