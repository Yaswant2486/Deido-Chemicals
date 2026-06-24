import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

const InquiryForm = ({ initialProductId = '', initialInquiryType = 'Product Inquiry', buttonText = 'Submit Inquiry' }) => {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    inquiryType: initialInquiryType,
    productOfInterest: initialProductId,
    message: ''
  });
  const [status, setStatus] = useState({ type: null, message: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Fetch products list to populate the dropdown selection
    const fetchProductsForDropdown = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/products');
        if (response.ok) {
          const data = await response.json();
          setProducts(data);
        }
      } catch (error) {
        console.error('Failed to load products for form dropdown', error);
      }
    };
    fetchProductsForDropdown();
  }, []);

  // Update product field if initial value changes (e.g. user clicks inquiry on a specific detail page)
  useEffect(() => {
    if (initialProductId) {
      setFormData(prev => ({ ...prev, productOfInterest: initialProductId }));
    }
  }, [initialProductId]);

  useEffect(() => {
    if (initialInquiryType) {
      setFormData(prev => ({ ...prev, inquiryType: initialInquiryType }));
    }
  }, [initialInquiryType]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: '' });

    // Client-side validations
    if (!formData.name || !formData.company || !formData.email || !formData.phone || !formData.message) {
      setStatus({ type: 'error', message: 'Please complete all required fields.' });
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          type: 'success',
          message: data.message || 'Thank you! Your inquiry was successfully recorded.'
        });
        // Clear Form fields
        setFormData({
          name: '',
          company: '',
          email: '',
          phone: '',
          inquiryType: 'Product Inquiry',
          productOfInterest: '',
          message: ''
        });
      } else {
        setStatus({
          type: 'error',
          message: data.message || 'An error occurred during submission. Please try again.'
        });
      }
    } catch (error) {
      console.error('Submission Error:', error);
      setStatus({
        type: 'error',
        message: 'Could not connect to the server. Please verify the backend API is active.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      background: 'var(--color-surface)',
      border: '1px solid var(--color-border)',
      boxShadow: 'var(--shadow-lg)',
      borderRadius: 'var(--radius-md)',
      padding: '30px',
      width: '100%'
    }}>
      <h3 style={{
        fontFamily: 'var(--font-heading)',
        fontSize: '22px',
        fontWeight: '700',
        marginBottom: '20px',
        color: 'var(--color-primary)',
        borderBottom: '1px solid var(--color-border)',
        paddingBottom: '12px'
      }}>
        Commercial & Technical Inquiry
      </h3>

      {status.type === 'success' && (
        <div style={{
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          border: '1px solid var(--color-accent-green)',
          color: 'var(--color-accent-green)',
          padding: '16px',
          borderRadius: 'var(--radius-sm)',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          fontSize: '14px'
        }}>
          <CheckCircle2 size={20} style={{ flexShrink: 0 }} />
          <span>{status.message}</span>
        </div>
      )}

      {status.type === 'error' && (
        <div style={{
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid #EF4444',
          color: '#EF4444',
          padding: '16px',
          borderRadius: 'var(--radius-sm)',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          fontSize: '14px'
        }}>
          <AlertCircle size={20} style={{ flexShrink: 0 }} />
          <span>{status.message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid-2" style={{ gap: '20px', marginBottom: '20px' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Rajesh Kumar"
              className="form-input"
              required
              disabled={loading}
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Company Name *</label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="e.g., Tata Steel"
              className="form-input"
              required
              disabled={loading}
            />
          </div>
        </div>

        <div className="grid-2" style={{ gap: '20px', marginBottom: '20px' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Email Address *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g., rajesh@company.com"
              className="form-input"
              required
              disabled={loading}
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Contact Number *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g., +91 98765 43210"
              className="form-input"
              required
              disabled={loading}
            />
          </div>
        </div>

        <div className="grid-2" style={{ gap: '20px', marginBottom: '20px' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Inquiry Type *</label>
            <select
              name="inquiryType"
              value={formData.inquiryType}
              onChange={handleChange}
              className="form-input"
              style={{ height: '48px' }}
              disabled={loading}
            >
              <option value="Product Inquiry">Product Inquiry</option>
              <option value="Request PDS/SDS">Request PDS/SDS Sheets</option>
              <option value="Bulk Quotation">Bulk Quotation</option>
              <option value="Partnership">Partnership</option>
              <option value="General Support">General Support</option>
            </select>
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Product of Interest</label>
            <select
              name="productOfInterest"
              value={formData.productOfInterest}
              onChange={handleChange}
              className="form-input"
              style={{ height: '48px' }}
              disabled={loading}
            >
              <option value="">-- Select Specific Product (Optional) --</option>
              {products.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: '25px' }}>
          <label className="form-label">Your Message *</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Please detail your application requirements, thickness needs, or shipping questions..."
            className="form-input"
            required
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: '100%', height: '48px', gap: '10px' }}
          disabled={loading}
        >
          {loading ? 'Submitting...' : buttonText}
          <Send size={16} />
        </button>
      </form>
    </div>
  );
};

export default InquiryForm;
