import React from 'react';
import { useLocation } from 'react-router-dom';
import { Mail, MapPin, Phone, Clock, ShieldCheck } from 'lucide-react';
import InquiryForm from '../components/common/InquiryForm';

const Contact = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const isPdsRequest = params.get('type') === 'pds_request';
  const initialType = isPdsRequest ? 'Request PDS/SDS' : 'Product Inquiry';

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
          <h1 style={{ color: '#FFFFFF', fontSize: '38px', fontWeight: 800, marginBottom: '10px' }}>Contact Our Team</h1>
          <p style={{ color: 'var(--color-accent-green)', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '13px', fontWeight: 700 }}>
            Connect with Jamshedpur's anti-rust specialists
          </p>
        </div>
      </section>

      {/* Main Form and details */}
      <section className="section" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '40px'
          }} className="contact-layout-helper">
            
            {/* Contact Details Column */}
            <div>
              <div style={{
                background: '#FFFFFF',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
                padding: '30px',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px'
              }}>
                <h3 style={{ fontSize: '20px', color: 'var(--color-primary)', fontWeight: 700, borderBottom: '1px solid var(--color-border)', paddingBottom: '12px' }}>
                  HQ Information
                </h3>

                {/* Card 1 */}
                <div style={{ display: 'flex', gap: '15px' }}>
                  <MapPin size={22} style={{ color: 'var(--color-accent-green)', flexShrink: 0, marginTop: '4px' }} />
                  <div>
                    <h4 style={{ fontSize: '15px', color: 'var(--color-primary)', fontWeight: 600, marginBottom: '4px' }}>Address</h4>
                    <p style={{ fontSize: '14px', color: 'var(--color-text-light)', lineHeight: '1.5' }}>
                      Deido Chemicals,<br />
                      Techno Tower, Dobo Road,<br />
                      near Ashiana Prakriti,<br />
                      Jamshedpur, Jharkhand 831012
                    </p>
                  </div>
                </div>

                {/* Card 2 */}
                <div style={{ display: 'flex', gap: '15px' }}>
                  <Mail size={22} style={{ color: 'var(--color-accent-green)', flexShrink: 0 }} />
                  <div>
                    <h4 style={{ fontSize: '15px', color: 'var(--color-primary)', fontWeight: 600, marginBottom: '4px' }}>Email Queries</h4>
                    <a href="mailto:deidochemicals@gmail.com" style={{ fontSize: '14px', color: 'var(--color-text-light)' }} onMouseOver={(e) => e.target.style.color = 'var(--color-accent-green)'} onMouseOut={(e) => e.target.style.color = 'var(--color-text-light)'}>
                      deidochemicals@gmail.com
                    </a>
                  </div>
                </div>

                {/* Card 3 */}
                <div style={{ display: 'flex', gap: '15px' }}>
                  <Phone size={22} style={{ color: 'var(--color-accent-green)', flexShrink: 0 }} />
                  <div>
                    <h4 style={{ fontSize: '15px', color: 'var(--color-primary)', fontWeight: 600, marginBottom: '4px' }}>Direct Phone</h4>
                    <span style={{ fontSize: '14px', color: 'var(--color-text-light)' }}>
                      +91 (0657) 234-5678
                    </span>
                  </div>
                </div>

                {/* Card 4 */}
                <div style={{ display: 'flex', gap: '15px' }}>
                  <Clock size={22} style={{ color: 'var(--color-accent-green)', flexShrink: 0 }} />
                  <div>
                    <h4 style={{ fontSize: '15px', color: 'var(--color-primary)', fontWeight: 600, marginBottom: '4px' }}>Business Hours</h4>
                    <p style={{ fontSize: '14px', color: 'var(--color-text-light)' }}>
                      Monday – Saturday: 9:00 AM – 6:00 PM<br />
                      Closed on Sundays
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div>
              <InquiryForm initialInquiryType={initialType} buttonText="Send Inquiry Message" />
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Google Map Section */}
      <section style={{ height: '450px', width: '100%', position: 'relative' }}>
        <iframe
          title="Deido Chemicals Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3676.8407425114777!2d86.1558296760592!3d22.845347222588365!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f5e3640b8a4f65%3A0xe7f920257e84ba2b!2sAshiana%20Prakriti!5e0!3m2!1sen!2sin!4v1717387192931!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>

      {/* Styled CSS for responsive layout */}
      <style>{`
        @media (max-width: 768px) {
          .contact-layout-helper {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Contact;
