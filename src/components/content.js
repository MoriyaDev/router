import React from 'react';
import './css/content.css';

const Content = () => {
  return (
   <div style={{
    display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center', // אנכי
      alignItems: 'center',     // אופקי
      height: '80vh',           // גובה כמעט מלא של המסך
      padding: '20px',
      textAlign: 'center'
    }}>
      <h2>בית</h2>
      <p>זהו עמוד בית .</p>
    </div>
  );
};

export default Content;
