'use client';

import { useState } from 'react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header className="nav-wrapper">
        <nav className="nav-pill" aria-label="Main Navigation">
          <ul className="nav-links">
            <li>
              <a href="#home" className="nav-link active">
                Home
              </a>
            </li>
            <li>
              <a href="#services" className="nav-link">
                Services
              </a>
            </li>
            <li>
              <a href="#insights" className="nav-link">
                Insights
              </a>
            </li>
          </ul>

          <a href="#home" className="nav-brand-logo" title="TeraRobots India">
            <img
              src="/assets/images/logo.webp"
              alt="TeraRobots Logo"
              className="menu-logo-img"
            />
          </a>

          <ul className="nav-links">
            <li>
              <a href="#vr-stem" className="nav-link">
                VR &amp; STEM
              </a>
            </li>
            <li>
              <a href="#about" className="nav-link">
                About Us
              </a>
            </li>
            <li>
              <a href="#contact" className="nav-link">
                Contact
              </a>
            </li>
          </ul>

          <button
            type="button"
            className="nav-mobile-toggle"
            id="mobileNavToggle"
            aria-label="Open Navigation Menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </nav>
      </header>

      <div
        className={`mobile-nav-drawer${mobileMenuOpen ? ' open' : ''}`}
        id="mobileNavDrawer"
      >
        <div
          style={{
            paddingBottom: '12px',
            borderBottom: '1px solid rgba(0,0,0,0.08)',
          }}
        >
          <img
            src="/assets/images/logo.webp"
            alt="TeraRobots Logo"
            style={{ maxHeight: '28px', width: 'auto' }}
          />
        </div>
        <a href="#home" onClick={closeMenu}>
          Home
        </a>
        <a href="#services" onClick={closeMenu}>
          Our Services
        </a>
        <a href="#insights" onClick={closeMenu}>
          Robotics Insights
        </a>
        <a href="#vr-stem" onClick={closeMenu}>
          VR &amp; STEM Field Trips
        </a>
        <a href="#about" onClick={closeMenu}>
          About TeraRobots
        </a>
        <a href="#testimonials" onClick={closeMenu}>
          Testimonials
        </a>
        <a href="#faq" onClick={closeMenu}>
          Frequently Asked Questions
        </a>
        <a href="#contact" onClick={closeMenu}>
          Contact Us
        </a>
      </div>
    </>
  );
}
