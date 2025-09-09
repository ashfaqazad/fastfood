import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-5 w-100">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
        
        {/* Logo / Home */}
        <Link 
          to="/" 
          className="text-light text-decoration-none fs-5 fw-bold d-flex align-items-center gap-2"
        >
          🍔 <span>Foodies Hub</span>
        </Link>

        {/* Menu Links */}
        {/* <div className="d-flex gap-3">
          <Link to="/about" className="text-light text-decoration-none small hover-underline">
            About
          </Link>
          <Link to="/menu" className="text-light text-decoration-none small hover-underline">
            Menu
          </Link>
          <Link to="/contact" className="text-light text-decoration-none small hover-underline">
            Contact
          </Link>
        </div> */}

        {/* Copyright */}
        <span className="small text-secondary">
          © 2025 Foodies Hub Pvt. Ltd. — All Rights Reserved.
        </span>
      </div>
    </footer>
  );
}

export default Footer;
