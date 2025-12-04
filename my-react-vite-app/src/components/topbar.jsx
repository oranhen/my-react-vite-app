import React from 'react';
import './topbar.css';

export default function Topbar() {
  return (
    <nav className="topbar">
      <div className="topbar-container">
        <div className="topbar-logo">
          <h1>My App</h1>
        </div>
        <ul className="topbar-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}
