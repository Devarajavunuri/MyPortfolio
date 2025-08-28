import React from "react";
import "./Footer.css"; 
import "@fortawesome/fontawesome-free/css/all.min.css";

function Footer() {
  return (
    <footer id="contact" className="footer">
      <h2 className="footer-name">Devaraj</h2>

      <div className="footer-icons">
        {/* Existing links */}
        <a
          href="https://wa.me/919701150364"
          target="_blank"
          rel="noopener noreferrer"
          className="icon whatsapp"
        >
          <i className="fab fa-whatsapp"></i>
        </a>

        <a
          href="mailto:avunuridevaraj@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="icon email"
        >
          <i className="fas fa-envelope"></i>
        </a>

        <a
          href="https://linkedin.com/in/devarajavunuri/"
          target="_blank"
          rel="noopener noreferrer"
          className="icon linkedin"
        >
          <i className="fab fa-linkedin"></i>
        </a>

        {/* New links */}
        <a
          href="https://github.com/devarajavunuri"
          target="_blank"
          rel="noopener noreferrer"
          className="icon github"
        >
          <i className="fab fa-github"></i>
        </a>

        <a
          href="https://instagram.com/avunuridevaraj"
          target="_blank"
          rel="noopener noreferrer"
          className="icon instagram"
        >
          <i className="fab fa-instagram"></i>
        </a>

        
      </div>

      <p className="footer-text">© 2025 Devaraj. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
