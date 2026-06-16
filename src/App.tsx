import React, { useState } from 'react';

function App() {

  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const validateEmail = (e) => {

    e.preventDefault();

    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (pattern.test(email)) {
      setMessage('Valid Email Address');
    }
    else {
      setMessage('Invalid Email Address');
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>

      <h1>Email Validation Form</h1>

      <form onSubmit={validateEmail}>

        <input
          type="text"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <button type="submit">
          Validate
        </button>

      </form>

      <h2>{message}</h2>

    </div>
  );
}

export default App;
