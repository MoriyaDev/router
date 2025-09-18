import React from 'react';
import './css/side.css';

const Side = () => {
  return (
    <aside className="sidebar">
      <h2>קטגוריות</h2>
      <ul>
        <li><a href="/news">חדשות</a></li>
        <li><a href="/sports">ספורט</a></li>
        <li><a href="/tech">טכנולוגיה</a></li>
        <li><a href="/economy">כלכלה</a></li>
      </ul>
    </aside>
  );
};

export default Side;
