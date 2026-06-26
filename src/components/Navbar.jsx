import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../contexts/AppContext'

const Navbar = () => {
  const { theme, toggleTheme } = useApp()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location])

  const navItems = [
    { path: '/', label: 'About', hash: '#about' },
    { path: '/', label: 'Tech Stack', hash: '#techstack' },
    { path: '/', label: 'Projects', hash: '#projects' },
    { path: '/', label: 'Achievements', hash: '#achievements' },
    { path: '/', label: 'Contact', hash: '#contact' },
    { path: '/blog', label: 'Blog', hash: '' }
  ]

  const handleNavClick = (path, hash) => {
    if (path === '/blog') {
      navigate('/blog')
    } else if (hash) {
      if (location.pathname !== '/') {
        navigate('/')
        setTimeout(() => {
          document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
        }, 100)
      } else {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      navigate('/')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="navbar-brand" onClick={() => handleNavClick('/', '')}>
            <span className="brand-text gradient-text">AD</span>
            {/* <span className="brand-dot">.</span> */}
          </div>

          <div className="nav-links">
            {navItems.map((item) => (
              <button
                key={item.label}
                className="nav-item"
                onClick={() => handleNavClick(item.path, item.hash)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="nav-actions">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <svg className="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
              ) : (
                <svg className="theme-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              )}
            </button>
            <button
              className="mobile-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className={`bar ${isMobileMenuOpen ? 'open' : ''}`}></span>
              <span className={`bar ${isMobileMenuOpen ? 'open' : ''}`}></span>
              <span className={`bar ${isMobileMenuOpen ? 'open' : ''}`}></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="drawer-content">
          {navItems.map((item) => (
            <button
              key={item.label}
              className="drawer-item"
              onClick={() => handleNavClick(item.path, item.hash)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Backdrop */}
      {isMobileMenuOpen && (
        <div className="drawer-backdrop" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 1.5rem 0;
          transition: all 0.4s ease;
        }

        .navbar.scrolled {
          padding: 0.85rem 0;
          background: var(--bg-nav);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.02);
        }

        .navbar .container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
        }

        .navbar-brand {
          cursor: pointer;
          display: flex;
          align-items: baseline;
          gap: 2px;
          flex-shrink: 0;
          transition: var(--transition);
        }

        .navbar-brand:hover {
          transform: scale(1.04);
        }

        .brand-text {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .brand-dot {
          font-size: 2rem;
          color: var(--primary);
          font-weight: 800;
          line-height: 1;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .nav-item {
          background: none;
          border: none;
          color: var(--text-muted);
          font-size: 0.88rem;
          font-weight: 500;
          padding: 0.4rem 0.75rem;
          border-radius: 8px;
          cursor: pointer;
          transition: var(--transition);
          font-family: inherit;
        }

        .nav-item:hover {
          color: var(--text-main);
          background: var(--bg-card);
        }

        .theme-toggle {
          background: none;
          border: none;
          color: var(--text-muted);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition);
        }

        .theme-toggle:hover {
          color: var(--text-main);
          background: var(--bg-card);
          transform: scale(1.05) rotate(15deg);
        }

        .theme-icon {
          width: 18px;
          height: 18px;
          transition: transform 0.4s ease;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-shrink: 0;
        }

        .mobile-toggle {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.4rem;
        }

        .bar {
          display: block;
          width: 22px;
          height: 2px;
          background: var(--text-main);
          border-radius: 2px;
          transition: all 0.3s ease;
          transform-origin: center;
        }

        .bar.open:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .bar.open:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .bar.open:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        /* Mobile Drawer */
        .mobile-drawer {
          position: fixed;
          top: 0;
          right: -100%;
          width: 280px;
          height: 100vh;
          background: rgba(15, 15, 20, 0.98);
          backdrop-filter: blur(20px);
          border-left: 1px solid var(--border);
          z-index: 999;
          transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          flex-direction: column;
          padding-top: 5rem;
        }

        .mobile-drawer.open {
          right: 0;
        }

        .drawer-content {
          display: flex;
          flex-direction: column;
          padding: 1.5rem;
          gap: 0.5rem;
        }

        .drawer-item {
          background: none;
          border: none;
          color: var(--text-muted);
          font-size: 1.1rem;
          font-weight: 500;
          padding: 1rem 1.25rem;
          text-align: left;
          border-radius: 12px;
          cursor: pointer;
          transition: var(--transition);
          font-family: inherit;
        }

        .drawer-item:hover {
          color: var(--text-main);
          background: var(--bg-card);
        }

        .drawer-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 998;
          backdrop-filter: blur(4px);
        }

        @media (max-width: 900px) {
          .nav-links {
            display: none;
          }

          .mobile-toggle {
            display: flex;
          }
        }
      `}</style>
    </>
  )
}

export default Navbar