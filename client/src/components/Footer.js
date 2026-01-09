import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-content">
          <p className="footer-text">
            Powered by <a href="https://github.com/dequelabs/axe-core" target="_blank" rel="noopener noreferrer">axe-core</a>
          </p>
          <p className="footer-text">
            Testing against WCAG 2.1 Guidelines
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
