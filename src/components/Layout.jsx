// src/components/Layout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

// This component renders the Navbar and the current page's content (via Outlet)
const Layout = () => {
  return (
    <div className="app-container">
      <Navbar /> {/* This renders the navigation bar */}
      <main className="main-content">
        {/* This renders the current page (e.g., Home, BrowseBooks) */}
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;