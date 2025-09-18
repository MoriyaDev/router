import React from 'react';
import './css/header.css';
import { Link } from 'react-router-dom'; // 👈 זה מה שחסר לך

const Header = () => {
    return (
        <nav className="navbar">
            <Link to="/">בית</Link>
            <Link to="/about">אודות</Link>       
            <Link to="/contact">צור קשר</Link>      
        </nav>
    );
};

export default Header;
