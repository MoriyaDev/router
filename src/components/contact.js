import React from 'react'

const Contact = () => {
  return (
     <div  style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center', // אנכי
      alignItems: 'center',     // אופקי
      height: '80vh',           // גובה כמעט מלא של המסך
      padding: '20px',
      textAlign: 'center'
    }}>
      <h2>צור קשר</h2>
      <p>זהו עמוד צור קשר .</p>
    </div>
  )
}

export default Contact
