import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, FileText, Mail, Calendar } from 'lucide-react';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/products?featured=true');
        if (response.ok) {
          const data = await response.json();
          setFeaturedProducts(data);
        }
      } catch (e) {
        console.error('Failed to load featured products', e);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const productCategories = [
    {
      name: 'Cutting and Grinding Oils',
      desc: 'Formulations that suppress frictional heat and tool wear during machining and grinding processes.',
      iconPath: 'M6 18L18 6M6 6l12 12', // simple custom paths
      categoryKey: 'Cutting & Grinding Oils'
    },
    {
      name: 'Rolling Oils & Temper Rolling Fluids',
      desc: 'High-performance lubrication systems for metal plate compression and surface finishing operations.',
      iconPath: 'M4 8h16M4 16h16',
      categoryKey: 'Rolling Oils & Temper Rolling Fluids'
    },
    {
      name: 'Plastic Processing Oils',
      desc: 'Extrusion lubricants and mold release agents for hot and cold metal forging works.',
      iconPath: 'M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6',
      categoryKey: 'Plastic Processing Oils'
    },
    {
      name: 'Rust Preventive Oils & Cleaning Agents',
      desc: 'Moisture-displacing protective films and bio-degradable alkaline metal washing detergents.',
      iconPath: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
      categoryKey: 'Rust Preventive Oils & Metal Cleaning Agents'
    },
    {
      name: 'Heat Treatment Oils & Fluids',
      desc: 'Quenching oils designed to manage cooling speed and maximize structural metal hardness.',
      iconPath: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z',
      categoryKey: 'Heat Treatment Oils & Fluids'
    },
    {
      name: 'Green Energy Lubricants',
      desc: 'Specialized bio-degradable gear oils for wind turbine actuators and PV tracker components.',
      iconPath: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707.707F12 12a4 4 0 118 0 4 4 0 01-8 0z',
      categoryKey: 'Green Energy Lubricants'
    }
  ];

  const newsItems = [
    { date: '2026.06.23', category: 'Notice', title: 'Corporate website renewal completed for India localization' },
    { date: '2026.04.15', category: 'Product', title: 'Acquired new local production plant operations in Adityapur Industrial Area, Jamshedpur' },
    { date: '2026.02.10', category: 'Green Energy', title: 'Launched EcoShield-Bio biodegradable ester-based anti-rust fluid series' }
  ];

  return (
    <div style={{ overflowX: 'hidden' }}>
      {/* 1. Hero Banner */}
      <section style={{
        position: 'relative',
        height: '80vh',
        minHeight: '550px',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(to right, rgba(10, 37, 64, 0.95), rgba(10, 37, 64, 0.6)), url("/images/hero.png") center/cover no-repeat',
        color: '#FFFFFF'
      }}>
        <div className="container" style={{ zIndex: 2 }}>
          <div style={{ maxWidth: '700px' }} className="animate-fade-in">
            <h1 style={{
              fontSize: 'clamp(28px, 5.5vw, 52px)',
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: '20px',
              color: '#FFFFFF'
            }}>
              Deido Chemical's Technology and Trust,<br />
              moving forward with our customers
            </h1>
            <p style={{
              fontSize: 'clamp(14px, 2vw, 17px)',
              marginBottom: '35px',
              color: '#E2E8F0',
              lineHeight: 1.6
            }}>
              Developing high-performance metalworking oils, specialized anti-rust fluids, and biodegradable green energy lubricants. Proudly localizing global chemical expertise for India's industrial sector.
            </p>
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
              <Link to="/products" className="btn btn-primary" style={{ gap: '8px' }}>
                Our Products Catalog
                <ArrowRight size={16} />
              </Link>
              <Link to="/sustainability" className="btn btn-outline-white">
                Sustainability Program
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. News Section */}
      <section style={{ padding: '40px 0', backgroundColor: '#FFFFFF', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '200px 1fr',
            alignItems: 'flex-start',
            gap: '20px'
          }} className="news-layout-helper">
            <div>
              <span className="section-subtitle" style={{ marginBottom: '4px' }}>Latest News</span>
              <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--color-primary)' }}>NEWS</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {newsItems.map((news, idx) => (
                <div key={idx} style={{
                  display: 'flex',
                  gap: '20px',
                  alignItems: 'center',
                  borderBottom: idx === newsItems.length - 1 ? 'none' : '1px solid var(--color-border)',
                  paddingBottom: '12px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--color-text-light)', minWidth: '100px' }}>
                    <Calendar size={14} style={{ color: 'var(--color-accent-green)' }} />
                    <span>{news.date}</span>
                  </div>
                  <span className="badge badge-primary" style={{ fontSize: '10px', padding: '2px 8px' }}>
                    {news.category}
                  </span>
                  <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-text)' }}>
                    {news.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. About Us / Vision Section */}
      <section className="section" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: '50px' }}>
            <div className="animate-fade-in">
              <span className="section-subtitle">About Us</span>
              <h2 style={{ fontSize: '32px', marginBottom: '20px', fontWeight: 800, color: 'var(--color-primary)' }}>
                Deido Chemical's Vision
              </h2>
              <p style={{ color: 'var(--color-text)', fontSize: '15px', marginBottom: '16px', lineHeight: '1.7' }}>
                We listen to our customers, value trust, and drive continuous chemical innovation. 
                While providing the highest quality industrial oils, we continue to take on engineering challenges and grow together towards the future, aiming to become your trusted partner.
              </p>
              <p style={{ color: 'var(--color-text-light)', fontSize: '14px', marginBottom: '24px', lineHeight: '1.7' }}>
                Our corporate plant in Jamshedpur delivers localized metal preservation formulations, combining reliable chemical structures with green energy values.
              </p>
              <Link to="/about" className="btn btn-secondary" style={{ gap: '8px' }}>
                Learn More About Us
                <ArrowRight size={14} />
              </Link>
            </div>
            <div>
              <img
                src="/images/lab.png"
                alt="Deido Laboratory Team"
                style={{
                  width: '100%',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-lg)',
                  border: '1px solid var(--color-border)'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Product Introduction Section (Categories Grid) */}
      <section className="section" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div className="section-title-wrap">
            <span className="section-subtitle">Our Portfolios</span>
            <h2 className="section-title">Product Introduction</h2>
            <p className="section-description">
              We provide specialty fluids that optimize cutting, forging, quenching, and solar/wind actuator efficiency.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '30px'
          }}>
            {productCategories.map((cat, idx) => (
              <Link
                key={idx}
                to={`/products?category=${encodeURIComponent(cat.categoryKey)}`}
                className="glass-card"
                style={{
                  background: '#FFFFFF',
                  padding: '30px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  justifyContent: 'space-between',
                  textDecoration: 'none'
                }}
              >
                <div>
                  <div style={{
                    backgroundColor: cat.categoryKey === 'Green Energy Lubricants' 
                      ? 'rgba(16, 185, 129, 0.1)' 
                      : 'rgba(10, 37, 64, 0.05)',
                    color: cat.categoryKey === 'Green Energy Lubricants' 
                      ? 'var(--color-accent-green)' 
                      : 'var(--color-primary)',
                    width: '45px',
                    height: '45px',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '20px'
                  }}>
                    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d={cat.iconPath} />
                    </svg>
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '10px', color: 'var(--color-primary)' }}>
                    {cat.name}
                  </h3>
                  <p style={{ color: 'var(--color-text-light)', fontSize: '14px', lineHeight: '1.6', marginBottom: '20px' }}>
                    {cat.desc}
                  </p>
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: 'var(--color-accent-green)',
                  fontWeight: 700,
                  fontSize: '13px',
                  justifyContent: 'flex-end',
                  marginTop: 'auto'
                }}>
                  <span>Learn More</span>
                  <ArrowRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sustainability Section */}
      <section className="section" style={{
        background: 'linear-gradient(rgba(10, 37, 64, 0.92), rgba(10, 37, 64, 0.92)), url("/images/hero.png") center/cover no-repeat',
        color: '#FFFFFF'
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '40px',
            alignItems: 'center'
          }} className="sustainability-layout-helper">
            <div>
              <span className="section-subtitle">Sustainability</span>
              <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#FFFFFF' }}>Sustainability</h2>
            </div>
            <div>
              <p style={{ color: '#CBD5E1', fontSize: '15px', lineHeight: '1.7', marginBottom: '24px' }}>
                We aim for sustainable growth through environmental protection and social contribution, and strive to improve quality under ISO certification. We are committed to building a more prosperous future by taking on the challenge of creating a decarbonized society and promoting green energy technologies.
              </p>
              <Link to="/sustainability" className="btn btn-outline-white" style={{ display: 'inline-flex' }}>
                Learn More About Green Initiatives
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Contact CTA Box */}
      <section className="section" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 100%)',
            borderRadius: 'var(--radius-lg)',
            padding: '50px 40px',
            textAlign: 'center',
            color: '#FFFFFF',
            boxShadow: 'var(--shadow-xl)'
          }}>
            <h2 style={{ color: '#FFFFFF', fontSize: '28px', fontWeight: 800, marginBottom: '12px' }}>Contact</h2>
            <p style={{ color: '#94A3B8', fontSize: '15px', marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px auto' }}>
              For PDS, SDS, or other technical and commercial inquiries, please contact us by completing the forms below.
            </p>
            <div style={{
              display: 'flex',
              gap: '20px',
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}>
              <Link to="/contact?type=pds_request" className="btn btn-outline-white" style={{
                display: 'flex',
                gap: '8px',
                minWidth: '220px',
                borderColor: 'rgba(255, 255, 255, 0.4)'
              }}
              onMouseOver={(e) => { e.target.style.backgroundColor = '#FFFFFF'; e.target.style.color = 'var(--color-primary)'; }}
              onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#FFFFFF'; }}
              >
                <FileText size={16} />
                PDS / SDS Request
              </Link>
              <Link to="/contact" className="btn btn-primary" style={{
                display: 'flex',
                gap: '8px',
                minWidth: '220px'
              }}>
                <Mail size={16} />
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Responsive layout styles */}
      <style>{`
        @media (max-width: 768px) {
          .news-layout-helper,
          .sustainability-layout-helper {
            grid-template-columns: 1fr !important;
            gap: 15px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
