import React from 'react';
import { Link } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import '../style/Navbar.css';

function Navbar() {
  return (
    <nav className='navbar'>
      <div className='logo'>STAFF Dashboard</div>
      
      <div className='nav-links'>
        <NavLink to="/">
          🏠 Home
        </NavLink>
    
      </div>
    </nav>
  );
}

export default Navbar;