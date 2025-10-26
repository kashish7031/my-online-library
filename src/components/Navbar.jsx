// src/components/Navbar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';

// Navigation bar with links 
const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <NavLink to="/">Online Library</NavLink>
      </div>
      <ul className="navbar-links">
        <li>
          <NavLink 
            to="/" 
            className={({ isActive }) => (isActive ? 'active-link' : '')}
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/books"
            className={({ isActive }) => (isActive ? 'active-link' : '')}
          >
            Browse Books
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/add-book"
            className={({ isActive }) => (isActive ? 'active-link' : '')}
          >
            Add Book
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;