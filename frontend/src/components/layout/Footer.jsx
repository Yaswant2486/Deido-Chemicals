import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      backgroundColor: 'var(--color-primary-dark)',
      color: '#CBD5E1',
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      paddingTop: '60px',
      paddingBottom: '30px'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '40px',
          marginBottom: '50px'
        }}>
          {/* Brand Info & Address */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <polygon points="50,8 88,30 88,70 50,92 12,70 12,30" stroke="var(--color-accent-green)" strokeWidth="6" fill="rgba(16, 185, 129, 0.08)" strokeLinejoin="round" />
                  <path d="M38,38 L62,38 M50,38 L50,46 M50,46 L36,68 C33,73 36,77 41,77 L59,77 C64,77 67,73 64,68 L50,46" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <path d="M50,71 C50,64 56,60 56,60 C56,60 54,66 50,71 Z" fill="var(--color-accent-green)" />
                  <circle cx="50" cy="63" r="4" fill="var(--color-accent-green)" />
                </svg>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                <span style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '22px',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  letterSpacing: '0.5px'
                }}>DEIDO</span>
                <span style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '22px',
                  fontWeight: 500,
                  color: 'var(--color-accent-green)',
                  letterSpacing: '0.5px'
                }}>CHEMICALS</span>
              </div>
            </div>
            <p style={{ fontSize: '13px', lineHeight: '1.6', marginBottom: '18px', color: '#94A3B8' }}>
              Deido Chemicals HQ,<br />
              Techno Tower, Dobo Road,<br />
              near Ashiana Prakriti,<br />
              Jamshedpur, Jharkhand 831012
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link to="/contact?type=pds_request" style={{
                display: 'inline-block',
                textAlign: 'center',
                padding: '10px 20px',
                fontSize: '13px',
                backgroundColor: 'transparent',
                color: '#FFFFFF',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                borderRadius: 'var(--radius-sm)',
                fontWeight: '600'
              }}
              onMouseOver={(e) => { e.target.style.backgroundColor = '#FFFFFF'; e.target.style.color = 'var(--color-primary)'; }}
              onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#FFFFFF'; }}
              >
                PDS/SDS Request
              </Link>
              <Link to="/contact" style={{
                display: 'inline-block',
                textAlign: 'center',
                padding: '10px 20px',
                fontSize: '13px',
                backgroundColor: 'var(--color-accent-green)',
                color: '#FFFFFF',
                borderRadius: 'var(--radius-sm)',
                fontWeight: '600'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = 'var(--color-accent-green-hover)'}
              onMouseOut={(e) => e.target.style.backgroundColor = 'var(--color-accent-green)'}
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* About Us Sublinks */}
          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '15px', fontWeight: '700', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>
              About Us
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
              <li>
                <Link to="/about#president" style={{ color: '#94A3B8' }} onMouseOver={(e) => e.target.style.color = '#FFFFFF'} onMouseOut={(e) => e.target.style.color = '#94A3B8'}>Message from the President</Link>
              </li>
              <li>
                <Link to="/about#profile" style={{ color: '#94A3B8' }} onMouseOver={(e) => e.target.style.color = '#FFFFFF'} onMouseOut={(e) => e.target.style.color = '#94A3B8'}>Corporate Profile & History</Link>
              </li>
              <li>
                <Link to="/about#office" style={{ color: '#94A3B8' }} onMouseOver={(e) => e.target.style.color = '#FFFFFF'} onMouseOut={(e) => e.target.style.color = '#94A3B8'}>Office & Plant Locations</Link>
              </li>
              <li>
                <Link to="/about#iso" style={{ color: '#94A3B8' }} onMouseOver={(e) => e.target.style.color = '#FFFFFF'} onMouseOut={(e) => e.target.style.color = '#94A3B8'}>ISO Certifications</Link>
              </li>
            </ul>
          </div>

          {/* Products Sublinks */}
          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '15px', fontWeight: '700', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Products
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
              <li>
                <Link to={`/products?category=${encodeURIComponent('Cutting & Grinding Oils')}`} style={{ color: '#94A3B8' }} onMouseOver={(e) => e.target.style.color = '#FFFFFF'} onMouseOut={(e) => e.target.style.color = '#94A3B8'}>Cutting and Grinding Oils</Link>
              </li>
              <li>
                <Link to={`/products?category=${encodeURIComponent('Rolling Oils & Temper Rolling Fluids')}`} style={{ color: '#94A3B8' }} onMouseOver={(e) => e.target.style.color = '#FFFFFF'} onMouseOut={(e) => e.target.style.color = '#94A3B8'}>Rolling Oils & Temper Rolling Fluids</Link>
              </li>
              <li>
                <Link to={`/products?category=${encodeURIComponent('Plastic Processing Oils')}`} style={{ color: '#94A3B8' }} onMouseOver={(e) => e.target.style.color = '#FFFFFF'} onMouseOut={(e) => e.target.style.color = '#94A3B8'}>Plastic Processing Oils</Link>
              </li>
              <li>
                <Link to={`/products?category=${encodeURIComponent('Rust Preventive Oils & Metal Cleaning Agents')}`} style={{ color: '#94A3B8' }} onMouseOver={(e) => e.target.style.color = '#FFFFFF'} onMouseOut={(e) => e.target.style.color = '#94A3B8'}>Rust Preventive Oils & Cleaning Agents</Link>
              </li>
              <li>
                <Link to={`/products?category=${encodeURIComponent('Heat Treatment Oils & Fluids')}`} style={{ color: '#94A3B8' }} onMouseOver={(e) => e.target.style.color = '#FFFFFF'} onMouseOut={(e) => e.target.style.color = '#94A3B8'}>Heat Treatment Oils & Fluids</Link>
              </li>
              <li>
                <Link to={`/products?category=${encodeURIComponent('Green Energy Lubricants')}`} style={{ color: '#94A3B8' }} onMouseOver={(e) => e.target.style.color = '#FFFFFF'} onMouseOut={(e) => e.target.style.color = '#94A3B8'}>Green Energy Lubricants</Link>
              </li>
            </ul>
          </div>

          {/* Sustainability & News */}
          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: '15px', fontWeight: '700', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>
              General
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
              <li>
                <Link to="/sustainability" style={{ color: '#94A3B8' }} onMouseOver={(e) => e.target.style.color = '#FFFFFF'} onMouseOut={(e) => e.target.style.color = '#94A3B8'}>Sustainability</Link>
              </li>
              <li>
                <span style={{ color: '#94A3B8', cursor: 'pointer' }} onClick={() => alert("News Section: Corporate website renewal completed. Localized production lines setup in Jharkhand.")} onMouseOver={(e) => e.target.style.color = '#FFFFFF'} onMouseOut={(e) => e.target.style.color = '#94A3B8'}>News</span>
              </li>
              <li style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '10px', marginTop: '5px' }}>
                <span style={{ color: 'var(--color-accent-green)', cursor: 'pointer', display: 'inline-flex', gap: '8px' }} onClick={() => alert("Language Toggles: English (Active) / Japanese (MOCKED)")}>
                  <span>EN Page</span>
                  <span style={{ color: '#64748B' }}>|</span>
                  <span style={{ color: '#64748B' }}>JP Page</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          paddingTop: '25px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '15px',
          fontSize: '12px',
          color: '#64748B'
        }}>
          <span>Copyright © Deido Chemical Co.,Ltd. All Rights Reserved.</span>
          <div style={{ display: 'flex', gap: '20px' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => alert("Privacy Policy summary: Deido Chemicals protects user contact submissions strictly under corporate standards.")}>Privacy Policy</span>
            <span>ISO 9001 & 14001 Registered</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
