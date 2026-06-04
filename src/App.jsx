import React, { useState, useEffect } from 'react';

export default function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // Starts the 1-second interval when the component mounts
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // CLEANUP: Clears the interval when the component unmounts
    return () => {
      clearInterval(timerId);
    };
  }, []); // Empty array means this runs exactly once on mount

  return (
    <div style={containerStyle}>
      <h2>Digital Clock</h2>
      <h3 style={{ ...numberStyle, color: '#007acc', fontFamily: 'monospace' }}>
        {time.toLocaleTimeString()}
      </h3>
      <p style={hintStyle}>⏰ Automatically updates every single second via clean side-effects.</p>
    </div>
  );
}

const containerStyle = { textAlign: 'center', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', margin: '20px 0', backgroundColor: '#fff' };
const numberStyle = { fontSize: '2.5rem', margin: '15px 0' };
const hintStyle = { fontSize: '0.85rem', color: '#888', marginTop: '15px' };