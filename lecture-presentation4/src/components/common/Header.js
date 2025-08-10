"use client"

import { useState } from "react"
import { Link, useLocation } from "react-router-dom"

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow-lg">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-3 text-gradient" to="/">
          <i className="fas fa-home me-2"></i>
          HomeStyler
        </Link>

        <button className="navbar-toggler border-0" type="button" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isMenuOpen ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className={`nav-link px-3 ${isActive("/") ? "active" : ""}`} to="/">
                <i className="fas fa-home me-1"></i>Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link px-3 ${isActive("/designs") ? "active" : ""}`} to="/designs">
                <i className="fas fa-palette me-1"></i>Designs
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link px-3 ${isActive("/products") ? "active" : ""}`} to="/products">
                <i className="fas fa-couch me-1"></i>Products
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link px-3 ${isActive("/designers") ? "active" : ""}`} to="/designers">
                <i className="fas fa-user-tie me-1"></i>Designers
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link px-3 ${isActive("/wishlist") ? "active" : ""}`} to="/wishlist">
                <i className="fas fa-heart me-1"></i>Wishlist
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link px-3 ${isActive("/about") ? "active" : ""}`} to="/about">
                <i className="fas fa-info-circle me-1"></i>About
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link px-3 ${isActive("/contact") ? "active" : ""}`} to="/contact">
                <i className="fas fa-envelope me-1"></i>Contact
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link px-3 ${isActive("/feedback") ? "active" : ""}`} to="/feedback">
                <i className="fas fa-comment me-1"></i>Feedback
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Header
