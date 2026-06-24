import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Info, X, FileText, CheckCircle2, ChevronRight } from 'lucide-react';
import InquiryForm from '../components/common/InquiryForm';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [inquiryProductId, setInquiryProductId] = useState('');

  const inquirySectionRef = useRef(null);
  const location = useLocation();

  const categories = [
    'All',
    'Cutting & Grinding Oils',
    'Rolling Oils & Temper Rolling Fluids',
    'Plastic Processing Oils',
    'Rust Preventive Oils & Metal Cleaning Agents',
    'Heat Treatment Oils & Fluids',
    'Green Energy Lubricants'
  ];

  // Sync category state from URL parameter if present
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const catParam = params.get('category');
    if (catParam && categories.includes(catParam)) {
      setSelectedCategory(catParam);
    } else {
      setSelectedCategory('All');
    }
  }, [location.search]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        let url = 'http://localhost:5000/api/products';
        if (selectedCategory !== 'All') {
          url += `?category=${encodeURIComponent(selectedCategory)}`;
        }
        const response = await fetch(url);
        if (response.ok) {
          const data = await response.json();
          setProducts(data);
        }
      } catch (error) {
        console.error('Failed to load products', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [selectedCategory]);

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    const url = new URL(window.location);
    if (cat === 'All') {
      url.searchParams.delete('category');
    } else {
      url.searchParams.set('category', cat);
    }
    window.history.pushState({}, '', url);
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleInquiryTrigger = (productId) => {
    setInquiryProductId(productId);
    setSelectedProduct(null); // Close detail modal
    if (inquirySectionRef.current) {
      inquirySectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* Banner */}
      <section style={{
        background: 'linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 100%)',
        color: '#FFFFFF',
        padding: '60px 0',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{ color: '#FFFFFF', fontSize: '38px', fontWeight: 800, marginBottom: '10px' }}>Product Catalog</h1>
          <p style={{ color: 'var(--color-accent-green)', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '13px', fontWeight: 700 }}>
            Premium Anti-Rust Solutions & Green Energy Lubricants
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="section" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '260px 1fr',
            gap: '40px'
          }} className="products-layout-helper">
            
            {/* Sidebar Filters */}
            <aside>
              <div style={{
                background: '#FFFFFF',
                padding: '24px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
                marginBottom: '20px'
              }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px', color: 'var(--color-primary)' }}>
                  Categories
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => handleCategorySelect(cat)}
                      style={{
                        padding: '10px 12px',
                        textAlign: 'left',
                        border: 'none',
                        background: selectedCategory === cat ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
                        color: selectedCategory === cat ? 'var(--color-accent-green)' : 'var(--color-text)',
                        fontWeight: selectedCategory === cat ? 700 : 400,
                        borderRadius: 'var(--radius-sm)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '14px',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseOver={(e) => {
                        if (selectedCategory !== cat) e.target.style.background = 'var(--color-bg)';
                      }}
                      onMouseOut={(e) => {
                        if (selectedCategory !== cat) e.target.style.background = 'transparent';
                      }}
                    >
                      <span>{cat}</span>
                      <ChevronRight size={14} style={{ opacity: selectedCategory === cat ? 1 : 0 }} />
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Catalog Grid */}
            <main>
              {/* Search Bar */}
              <div style={{
                position: 'relative',
                marginBottom: '30px'
              }}>
                <input
                  type="text"
                  placeholder="Search products by name, formula, SKU..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="form-input"
                  style={{
                    paddingLeft: '48px',
                    height: '50px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                />
                <Search size={20} style={{
                  position: 'absolute',
                  left: '16px',
                  top: '15px',
                  color: 'var(--color-text-light)'
                }} />
              </div>

              {loading ? (
                <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--color-text-light)' }}>
                  Retrieving product database...
                </div>
              ) : filteredProducts.length === 0 ? (
                <div style={{
                  background: '#FFFFFF',
                  padding: '40px',
                  textAlign: 'center',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-text-light)'
                }}>
                  No products match your search or filter selection.
                </div>
              ) : (
                <div className="grid-2" style={{ gap: '30px' }}>
                  {filteredProducts.map((product) => (
                    <div key={product._id} className="glass-card" style={{
                      background: '#FFFFFF',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--color-border)',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%'
                    }}>
                      {/* Top banner accent based on product category */}
                      <div style={{
                        height: '10px',
                        background: product.category === 'Green Energy Lubricants' 
                          ? 'var(--color-accent-green)' 
                          : 'var(--color-accent-rust)'
                      }} />
                      
                      <div style={{ padding: '24px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                          <span className="badge badge-primary" style={{ fontSize: '11px' }}>
                            {product.category}
                          </span>
                          <span style={{ fontSize: '11px', color: 'var(--color-text-light)', fontWeight: 600 }}>
                            SKU: {product.sku}
                          </span>
                        </div>

                        <h3 style={{ fontSize: '18px', marginBottom: '10px', color: 'var(--color-primary)' }}>
                          {product.name}
                        </h3>
                        <p style={{ color: 'var(--color-text-light)', fontSize: '14px', marginBottom: '20px', flexGrow: 1 }}>
                          {product.shortDescription}
                        </p>

                        {/* Summary Specification Badges */}
                        <div style={{
                          backgroundColor: 'var(--color-bg)',
                          padding: '12px 16px',
                          borderRadius: 'var(--radius-sm)',
                          fontSize: '13px',
                          marginBottom: '20px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '6px'
                        }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: 'var(--color-text-light)' }}>Protection:</span>
                            <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>
                              {product.specifications?.rustProtectionPeriod || 'N/A'}
                            </span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: 'var(--color-text-light)' }}>Viscosity @40C:</span>
                            <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>
                              {product.specifications?.viscosityAt40C || 'N/A'}
                            </span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: 'var(--color-text-light)' }}>Biodegradability:</span>
                            <span style={{ fontWeight: 700, color: 'var(--color-accent-green)' }}>
                              {product.specifications?.biodegradability || 'N/A'}
                            </span>
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '10px', marginTop: 'auto' }}>
                          <button
                            onClick={() => setSelectedProduct(product)}
                            className="btn btn-secondary"
                            style={{ flex: 1, padding: '8px 16px', fontSize: '13px', gap: '6px' }}
                          >
                            <Info size={14} />
                            Full Specs
                          </button>
                          <button
                            onClick={() => handleInquiryTrigger(product._id)}
                            className="btn btn-primary"
                            style={{ flex: 1, padding: '8px 16px', fontSize: '13px' }}
                          >
                            Inquire Now
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </main>
          </div>
        </div>
      </section>

      {/* Styled CSS for responsive layout */}
      <style>{`
        @media (max-width: 768px) {
          .products-layout-helper {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(5, 22, 40, 0.7)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 2000,
          padding: '20px'
        }}>
          <div style={{
            background: '#FFFFFF',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-xl)',
            maxWidth: '700px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            position: 'relative'
          }}>
            {/* Modal Header */}
            <div style={{
              background: 'linear-gradient(135deg, var(--color-primary-dark), var(--color-primary))',
              color: '#FFFFFF',
              padding: '24px 30px',
              position: 'relative'
            }}>
              <button
                onClick={() => setSelectedProduct(null)}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: 'rgba(255,255,255,0.15)',
                  border: 'none',
                  color: '#FFFFFF',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={18} />
              </button>
              <span className="badge badge-green" style={{
                backgroundColor: 'rgba(16, 185, 129, 0.25)',
                color: '#FFFFFF',
                marginBottom: '10px'
              }}>
                {selectedProduct.category}
              </span>
              <h2 style={{ color: '#FFFFFF', fontSize: '24px', fontWeight: 800, paddingRight: '40px' }}>
                {selectedProduct.name}
              </h2>
              <span style={{ fontSize: '12px', opacity: 0.8 }}>SKU Code: {selectedProduct.sku}</span>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '30px' }}>
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '15px', color: 'var(--color-primary)', fontWeight: 700, marginBottom: '8px' }}>
                  Product Description
                </h4>
                <p style={{ color: 'var(--color-text-light)', fontSize: '14px', lineHeight: '1.6' }}>
                  {selectedProduct.longDescription || selectedProduct.shortDescription}
                </p>
              </div>

              {/* Key Features */}
              {selectedProduct.features && selectedProduct.features.length > 0 && (
                <div style={{ marginBottom: '24px' }}>
                  <h4 style={{ fontSize: '15px', color: 'var(--color-primary)', fontWeight: 700, marginBottom: '12px' }}>
                    Key Performance Features
                  </h4>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {selectedProduct.features.map((feat, i) => (
                      <li key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '14px', color: 'var(--color-text-light)' }}>
                        <CheckCircle2 size={16} style={{ color: 'var(--color-accent-green)', flexShrink: 0, marginTop: '2px' }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technical Specifications */}
              <div style={{ marginBottom: '30px' }}>
                <h4 style={{ fontSize: '15px', color: 'var(--color-primary)', fontWeight: 700, marginBottom: '12px' }}>
                  Technical Parameters
                </h4>
                <div style={{
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                  overflow: 'hidden'
                }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                    <thead>
                      <tr style={{ backgroundColor: 'var(--color-bg)', borderBottom: '1px solid var(--color-border)' }}>
                        <th style={{ padding: '10px 16px', textAlign: 'left', fontWeight: 600 }}>Parameter</th>
                        <th style={{ padding: '10px 16px', textAlign: 'left', fontWeight: 600 }}>Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                        <td style={{ padding: '10px 16px', fontWeight: 600 }}>Viscosity (at 40°C)</td>
                        <td style={{ padding: '10px 16px', color: 'var(--color-text-light)' }}>
                          {selectedProduct.specifications?.viscosityAt40C || 'N/A'}
                        </td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                        <td style={{ padding: '10px 16px', fontWeight: 600 }}>Flash Point</td>
                        <td style={{ padding: '10px 16px', color: 'var(--color-text-light)' }}>
                          {selectedProduct.specifications?.flashPoint || 'N/A'}
                        </td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                        <td style={{ padding: '10px 16px', fontWeight: 600 }}>Density</td>
                        <td style={{ padding: '10px 16px', color: 'var(--color-text-light)' }}>
                          {selectedProduct.specifications?.density || 'N/A'}
                        </td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                        <td style={{ padding: '10px 16px', fontWeight: 600 }}>Anti-Rust Shield Period</td>
                        <td style={{ padding: '10px 16px', color: 'var(--color-text-light)' }}>
                          {selectedProduct.specifications?.rustProtectionPeriod || 'N/A'}
                        </td>
                      </tr>
                      <tr>
                        <td style={{ padding: '10px 16px', fontWeight: 600 }}>Biodegradability Rate</td>
                        <td style={{ padding: '10px 16px', color: 'var(--color-accent-green)', fontWeight: 700 }}>
                          {selectedProduct.specifications?.biodegradability || 'N/A'}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Actions */}
              <div style={{
                display: 'flex',
                gap: '15px',
                borderTop: '1px solid var(--color-border)',
                paddingTop: '20px'
              }}>
                <button
                  onClick={() => handleInquiryTrigger(selectedProduct._id)}
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                >
                  Initiate Commercial Quote
                </button>
                <a
                  href="#sds-sheet"
                  onClick={(e) => { e.preventDefault(); alert("PDS/SDS Safety sheet request successfully logged in system. Standard sheet sent to email."); }}
                  className="btn btn-secondary"
                  style={{ gap: '8px' }}
                >
                  <FileText size={16} />
                  Request SDS Sheet
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Inquiry Form Section */}
      <section ref={inquirySectionRef} className="section" style={{ backgroundColor: '#FFFFFF', borderTop: '1px solid var(--color-border)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="section-title-wrap">
            <span className="section-subtitle">Connect With Us</span>
            <h2 className="section-title">Request a Specification Quote</h2>
            <p className="section-description">
              Provide your details below, and our Jamshedpur production unit will prepare a custom chemical application analysis.
            </p>
          </div>
          <InquiryForm initialProductId={inquiryProductId} buttonText="Submit Product Inquiry" />
        </div>
      </section>
    </div>
  );
};

export default Products;
