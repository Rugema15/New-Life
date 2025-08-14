import React from 'react';
import { Link } from 'react-router-dom'; // ✅ Import Link
import './App.css';

const Navbar = () => {
  return (
    <div className='navbar'>
      <span className="text-logo">
        ruG<span className="logo-red">ema</span>
      </span>
      <ul className="nav-menu">
        <li>
          <p className="nav-menutage">
            <Link to="/">Home</Link>
          </p>
        </li>
        <li>
          <p className="nav-menutage">
            <Link to="/about">About</Link>
          </p>
        </li>
        <li>
          <p className="nav-menutage">
            <Link to="/services">Services</Link>
          </p>
        </li>
        <li>
          <p className="nav-menutage">
            <Link to="/work">My Work</Link>
          </p>
        </li>
        <li>
          <p className="nav-menutage">
            <Link to="/contact">Contact</Link>
          </p>
        </li>
      </ul>

      <div className='nav-connect'>Connect Me</div>
    </div>
  );
};

export default Navbar;
