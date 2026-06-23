import React from 'react';

function App() {
  // The message we want to print
  const message = "Hello Yaseen! 🚀 This is my first React message.";

  // Print the message in the browser's DevTools console
  console.log(message);

  // Display the message in the browser window
  return (
    <div style={{
      textAlign: 'center',
      marginTop: '50px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1>📢 React Message Printer</h1>
      <p style={{ fontSize: '20px', color: '#333' }}>{message}</p>
      <p style={{ fontSize: '14px', color: '#888' }}>
        (Also printed in DevTools Console — press F12 to see)
      </p>
    </div>
  );
}

export default App;