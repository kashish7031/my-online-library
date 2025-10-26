// src/pages/NotFound.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const NotFound = () => {
  const location = useLocation(); // Hook to get current URL

  return (
    <div className="not-found-page">
      <h1>404 - Page Not Found</h1>
      <p>The page you were looking for at 
        <code>{location.pathname}</code> does not exist.
      </p> 
      
      <Link to="/" className="btn">
        Go Back to Home
      </Link> 
    </div>
  );
};

export default NotFound;