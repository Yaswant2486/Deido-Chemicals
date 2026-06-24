import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShieldAlert, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page transition
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const aboutSublinks = [
    { name: 'Message from the President', path: '/about#president' },
    { name: 'Corporate Profile & History', path: '/about#profile' },
    { name: 'Office Locations & Plant', path: '/about#office' },
    { name: 'ISO Certifications', path: '/about#iso' }
  ];

  const productSublinks = [
    { name: 'Cutting & Grinding Oils', category: 'Cutting & Grinding Oils' },
    { name: 'Rolling Oils & Temper Rolling Fluids', category: 'Rolling Oils & Temper Rolling Fluids' },
    { name: 'Plastic Processing Oils', category: 'Plastic Processing Oils' },
    { name: 'Rust Preventive Oils & Cleaning Agents', category: 'Rust Preventive Oils & Metal Cleaning Agents' },
    { name: 'Heat Treatment Oils & Fluids', category: 'Heat Treatment Oils & Fluids' },
    { name: 'Green Energy Lubricants', category: 'Green Energy Lubricants' }
  ];

  return (
    <nav className="glass-navbar scrolled-navbar-handler" style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      height: '80px',
      display: 'flex',
      alignItems: 'center',
      transition: 'all 0.3s ease',
      backgroundColor: scrolled ? 'rgba(10, 37, 64, 0.98)' : 'rgba(10, 37, 64, 0.88)',
      boxShadow: scrolled ? 'var(--shadow-md)' : 'none'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%'
      }}>
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <svg width="46" height="46" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon points="50,8 88,30 88,70 50,92 12,70 12,30" stroke="var(--color-accent-green)" strokeWidth="6" fill="rgba(16, 185, 129, 0.08)" strokeLinejoin="round" />
              <path d="M38,38 L62,38 M50,38 L50,46 M50,46 L36,68 C33,73 36,77 41,77 L59,77 C64,77 67,73 64,68 L50,46" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <path d="M50,71 C50,64 56,60 56,60 C56,60 54,66 50,71 Z" fill="var(--color-accent-green)" />
              <circle cx="50" cy="63" r="4" fill="var(--color-accent-green)" />
            </svg>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
              <span style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '26px',
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: '0.5px',
                lineHeight: 1
              }}>DEIDO</span>
              <span style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '26px',
                fontWeight: 500,
                color: 'var(--color-accent-green)',
                letterSpacing: '0.5px',
                lineHeight: 1
              }}>CHEMICALS</span>
            </div>
            <span style={{
              fontSize: '8px',
              color: '#94A3B8',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '1.5px',
              marginTop: '3px',
              display: 'block'
            }}>Green Energy & Rust Prevention</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div style={{ display: 'none', gap: '25px', alignItems: 'center' }} className="desktop-menu-helper">
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            
            {/* Home Link */}
            <Link
              to="/"
              style={{
                color: location.pathname === '/' ? 'var(--color-accent-green)' : '#E2E8F0',
                fontWeight: location.pathname === '/' ? '600' : '400',
                fontSize: '15px',
                padding: '8px 0'
              }}
              onMouseOver={(e) => { if (location.pathname !== '/') e.target.style.color = '#FFFFFF'; }}
              onMouseOut={(e) => { if (location.pathname !== '/') e.target.style.color = '#E2E8F0'; }}
            >
              Home
            </Link>

            {/* About Us Hover Dropdown */}
            <div className="nav-dropdown-wrapper" style={{ position: 'relative' }}>
              <Link
                to="/about"
                style={{
                  color: location.pathname === '/about' ? 'var(--color-accent-green)' : '#E2E8F0',
                  fontWeight: location.pathname === '/about' ? '600' : '400',
                  fontSize: '15px',
                  padding: '28px 0',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                About us <ChevronDown size={14} />
              </Link>
              <div className="nav-dropdown-menu">
                {aboutSublinks.map((sub, idx) => (
                  <Link
                    key={idx}
                    to={sub.path}
                    className="nav-dropdown-item"
                  >
                    {sub.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Products Hover Dropdown */}
            <div className="nav-dropdown-wrapper" style={{ position: 'relative' }}>
              <Link
                to="/products"
                style={{
                  color: location.pathname === '/products' ? 'var(--color-accent-green)' : '#E2E8F0',
                  fontWeight: location.pathname === '/products' ? '600' : '400',
                  fontSize: '15px',
                  padding: '28px 0',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                Products <ChevronDown size={14} />
              </Link>
              <div className="nav-dropdown-menu" style={{ minWidth: '320px' }}>
                {productSublinks.map((sub, idx) => (
                  <Link
                    key={idx}
                    to={`/products?category=${encodeURIComponent(sub.category)}`}
                    className="nav-dropdown-item"
                  >
                    {sub.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Sustainability Link */}
            <Link
              to="/sustainability"
              style={{
                color: location.pathname === '/sustainability' ? 'var(--color-accent-green)' : '#E2E8F0',
                fontWeight: location.pathname === '/sustainability' ? '600' : '400',
                fontSize: '15px',
                padding: '8px 0'
              }}
              onMouseOver={(e) => { if (location.pathname !== '/sustainability') e.target.style.color = '#FFFFFF'; }}
              onMouseOut={(e) => { if (location.pathname !== '/sustainability') e.target.style.color = '#E2E8F0'; }}
            >
              Sustainability
            </Link>
          </div>

          {/* Action buttons matching Daido's layout */}
          <div style={{ display: 'flex', gap: '10px', marginLeft: '10px' }}>
            <Link 
              to="/contact?type=pds_request" 
              className="btn btn-outline-white" 
              style={{ padding: '8px 16px', fontSize: '13px', borderColor: 'rgba(255, 255, 255, 0.4)' }}
              onMouseOver={(e) => { e.target.style.backgroundColor = '#FFFFFF'; e.target.style.color = 'var(--color-primary)'; }}
              onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#FFFFFF'; }}
            >
              PDS/SDS Request
            </Link>
            <Link to="/contact" className="btn btn-primary" style={{ padding: '8px 18px', fontSize: '13px' }}>
              Contact Us
            </Link>
          </div>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#FFFFFF',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center'
          }}
          className="mobile-toggle-btn"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Global CSS rules for Hover Dropdowns */}
      <style>{`
        .desktop-menu-helper {
          display: none !important;
        }
        @media (min-width: 992px) {
          .desktop-menu-helper {
            display: flex !important;
          }
          .mobile-toggle-btn {
            display: none !important;
          }
        }
        .nav-dropdown-wrapper:hover .nav-dropdown-menu {
          display: block;
          opacity: 1;
          transform: translateY(0);
          pointer-events: auto;
        }
        .nav-dropdown-menu {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          background-color: var(--color-primary-dark);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--radius-sm);
          padding: 8px 0;
          min-width: 250px;
          box-shadow: var(--shadow-lg);
          z-index: 1001;
          opacity: 0;
          transform: translateY(10px);
          transition: transform 0.2s ease, opacity 0.2s ease;
          pointer-events: none;
        }
        .nav-dropdown-item {
          display: block;
          padding: 10px 20px;
          color: #E2E8F0;
          font-size: 14px;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .nav-dropdown-item:hover {
          background-color: var(--color-accent-green);
          color: #FFFFFF;
        }
      `}</style>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '80px',
          left: 0,
          width: '100%',
          backgroundColor: 'var(--color-primary)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '20px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          zIndex: 999,
          maxHeight: 'calc(100vh - 80px)',
          overflowY: 'auto'
        }}>
          <Link to="/" style={{ color: '#FFFFFF', fontSize: '15px', padding: '6px 0' }}>Home</Link>
          
          <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '8px' }}>
            <span style={{ color: 'var(--color-accent-green)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase' }}>About Us</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingLeft: '12px', marginTop: '6px' }}>
              {aboutSublinks.map((sub, i) => (
                <Link key={i} to={sub.path} style={{ color: '#CBD5E1', fontSize: '14px' }}>{sub.name}</Link>
              ))}
            </div>
          </div>

          <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '8px' }}>
            <span style={{ color: 'var(--color-accent-green)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase' }}>Products</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingLeft: '12px', marginTop: '6px' }}>
              {productSublinks.map((sub, i) => (
                <Link key={i} to={`/products?category=${encodeURIComponent(sub.category)}`} style={{ color: '#CBD5E1', fontSize: '14px' }}>{sub.name}</Link>
              ))}
            </div>
          </div>

          <Link to="/sustainability" style={{ color: '#FFFFFF', fontSize: '15px', padding: '6px 0', borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '10px' }}>
            Sustainability
          </Link>
          
          <div style={{ display: 'flex', gap: '10px', marginTop: '10px', borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '15px' }}>
            <Link to="/contact?type=pds_request" className="btn btn-outline-white" style={{ flex: 1, padding: '8px 0', fontSize: '13px' }}>
              PDS/SDS Request
            </Link>
            <Link to="/contact" className="btn btn-primary" style={{ flex: 1, padding: '8px 0', fontSize: '13px' }}>
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
