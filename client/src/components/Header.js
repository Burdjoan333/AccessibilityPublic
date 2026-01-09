import React from 'react';
import { FaUniversalAccess } from 'react-icons/fa';
import './Header.css';

function Header() {
  return (
    <header className="header" role="banner">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <FaUniversalAccess className="logo-icon" aria-hidden="true" />
            <h1 className="logo-text">Accessibility Tester</h1>
          </div>
          <p className="tagline">
            Test your websites for WCAG 2.1 compliance
          </p>
        </div>
      </div>
    </header>
  );
}

export default Header;
