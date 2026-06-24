import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ShieldCheck, Mail, MapPin, Award, CheckCircle2 } from 'lucide-react';

const AboutUs = () => {
  const location = useLocation();

  // Scroll to section hash on load or hash change
  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location.hash, location.pathname]);

  const profileDetails = [
    { label: 'Trade Name', value: 'Deido Chemicals' },
    { label: 'Headquarters', value: 'Techno Tower, Dobo Road, near Ashiana Prakriti, Jamshedpur, Jharkhand 831012' },
    { label: 'Core Operations', value: 'Manufacturing, development, and sale of anti-rust protective oils and green energy industrial fluids.' },
    { label: 'Plant Location', value: 'Adityapur Industrial Area, Phase II, Jamshedpur' },
    { label: 'Email Contact', value: 'deidochemicals@gmail.com' },
    { label: 'Quality Standards', value: 'ISO 9001:2015 (Quality) & ISO 14001:2015 (Environmental)' }
  ];

  const milestones = [
    { year: '2016', title: 'Incorporation & Launch', desc: 'Deido Chemicals was founded in Jamshedpur to manufacture specialty solvent-based metal rust preventives.' },
    { year: '2018', title: 'ISO Certifications', desc: 'Achieved ISO 9001:2015 and ISO 14001:2015 compliance. Expanded sales across eastern Indian industrial hubs.' },
    { year: '2021', title: 'EcoShield R&D Initiative', desc: 'Initiated research on vegetable-derived ester bases to replace petroleum solvent fluids with biodegradable alternatives.' },
    { year: '2024', title: 'Green Energy Lubrication Launch', desc: 'Introduced high-performance eco-lubricants for wind turbine gearboxes and solar array tracking drives.' }
  ];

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
          <h1 style={{ color: '#FFFFFF', fontSize: '38px', fontWeight: 800, marginBottom: '10px' }}>Corporate Profile</h1>
          <p style={{ color: 'var(--color-accent-green)', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '13px', fontWeight: 700 }}>
            Who We Are & What We Stand For
          </p>
        </div>
      </section>

      {/* Message from the President */}
      <section id="president" className="section" style={{ backgroundColor: '#FFFFFF', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: '40px' }}>
            <div>
              <img
                src="/images/lab.png"
                alt="Deido Laboratory R&D"
                style={{
                  width: '100%',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-lg)',
                  border: '1px solid var(--color-border)'
                }}
              />
            </div>
            <div style={{ paddingLeft: '10px' }}>
              <span className="section-subtitle">President's Message</span>
              <h2 style={{ fontSize: '30px', marginBottom: '20px', color: 'var(--color-primary)', fontWeight: 800 }}>
                Moving Forward with Innovation
              </h2>
              <p style={{ color: 'var(--color-text)', fontSize: '15px', marginBottom: '16px', fontStyle: 'italic', fontWeight: 500 }}>
                "As India transitions towards green energy and advanced manufacturing, the demands on metal preservation technologies must evolve. Our mission is to bridge extreme protection with ecological safety."
              </p>
              <p style={{ color: 'var(--color-text-light)', fontSize: '14px', marginBottom: '16px', lineHeight: '1.6' }}>
                Deido Chemicals has consistently provided Indian metalworking industries with excellent anti-rust technologies. Our factory in Jamshedpur develops products that exceed expectations in salt spray tests while complying with environmental standards.
              </p>
              <p style={{ color: 'var(--color-text-light)', fontSize: '14px', marginBottom: '24px', lineHeight: '1.6' }}>
                By investing in bio-based ester research and focusing heavily on renewable green energy solutions, we are actively supporting the reduction of carbon footprint throughout Indian supply chains.
              </p>
              <div style={{ borderLeft: '3px solid var(--color-accent-green)', paddingLeft: '16px' }}>
                <strong style={{ color: 'var(--color-primary)', display: 'block' }}>Dr. A. K. Banerjee</strong>
                <span style={{ fontSize: '13px', color: 'var(--color-text-light)' }}>President & Chief Chemical Engineer, Deido Chemicals</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Profile Table & History */}
      <section id="profile" className="section" style={{ backgroundColor: 'var(--color-bg)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div className="section-title-wrap">
            <span className="section-subtitle">Credentials & timeline</span>
            <h2 className="section-title">Corporate Profile & History</h2>
            <p className="section-description">Key details of Deido Chemicals and our engineering milestones.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '40px' }} className="profile-layout-helper">
            {/* Overview Table */}
            <div className="glass-card" style={{ padding: '30px', background: '#FFFFFF' }}>
              <h3 style={{ fontSize: '18px', marginBottom: '20px', color: 'var(--color-primary)' }}>Overview</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                <tbody>
                  {profileDetails.map((detail, index) => (
                    <tr key={index} style={{
                      borderBottom: index === profileDetails.length - 1 ? 'none' : '1px solid var(--color-border)'
                    }}>
                      <td style={{
                        padding: '12px 10px',
                        fontWeight: 700,
                        color: 'var(--color-primary)',
                        width: '150px',
                        verticalAlign: 'top'
                      }}>
                        {detail.label}
                      </td>
                      <td style={{
                        padding: '12px 10px',
                        color: 'var(--color-text-light)',
                        lineHeight: '1.5'
                      }}>
                        {detail.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Timelines */}
            <div style={{ position: 'relative', paddingLeft: '30px', paddingTop: '10px' }}>
              <div style={{
                position: 'absolute',
                left: '9px',
                top: '15px',
                bottom: '15px',
                width: '2px',
                backgroundColor: 'var(--color-border)'
              }} />

              {milestones.map((m, idx) => (
                <div key={idx} style={{ position: 'relative', marginBottom: '28px' }}>
                  <div style={{
                    position: 'absolute',
                    left: '-30px',
                    top: '4px',
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    border: '4px solid var(--color-accent-green)',
                    zIndex: 2
                  }} />
                  <div style={{ paddingLeft: '10px' }}>
                    <span style={{
                      color: 'var(--color-accent-green)',
                      fontWeight: 800,
                      fontSize: '16px',
                      display: 'block'
                    }}>
                      {m.year}
                    </span>
                    <h4 style={{ fontSize: '15px', marginBottom: '4px', color: 'var(--color-primary)' }}>
                      {m.title}
                    </h4>
                    <p style={{ color: 'var(--color-text-light)', fontSize: '13px', lineHeight: '1.4' }}>
                      {m.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section id="office" className="section" style={{ backgroundColor: '#FFFFFF', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div className="section-title-wrap">
            <span className="section-subtitle">Locations</span>
            <h2 className="section-title">Office Locations & Plant</h2>
            <p className="section-description">Our centers of corporate operation and chemical manufacturing.</p>
          </div>

          <div className="grid-2">
            {/* HQ */}
            <div className="glass-card" style={{ padding: '30px', background: 'var(--color-bg)' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '15px' }}>
                <MapPin size={22} style={{ color: 'var(--color-accent-green)', marginTop: '2px' }} />
                <h3 style={{ fontSize: '18px', color: 'var(--color-primary)' }}>Corporate Headquarters</h3>
              </div>
              <p style={{ fontSize: '14px', color: 'var(--color-text)', lineHeight: '1.6', marginBottom: '15px' }}>
                **Deido Chemicals**<br />
                Techno Tower, Dobo Road, near Ashiana Prakriti,<br />
                Jamshedpur, Jharkhand 831012
              </p>
              <span style={{ fontSize: '13px', color: 'var(--color-text-light)' }}>
                General inquiries and executive administration office.
              </span>
            </div>

            {/* Plant */}
            <div className="glass-card" style={{ padding: '30px', background: 'var(--color-bg)' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '15px' }}>
                <ShieldCheck size={22} style={{ color: 'var(--color-accent-green)', marginTop: '2px' }} />
                <h3 style={{ fontSize: '18px', color: 'var(--color-primary)' }}>Manufacturing Plant & Laboratory</h3>
              </div>
              <p style={{ fontSize: '14px', color: 'var(--color-text)', lineHeight: '1.6', marginBottom: '15px' }}>
                **Adityapur Industrial Plant**<br />
                Phase II, Adityapur Industrial Area,<br />
                Jamshedpur, Jharkhand 832109
              </p>
              <span style={{ fontSize: '13px', color: 'var(--color-text-light)' }}>
                Blending facilities, testing labs, and SDS supply warehouse.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ISO Certifications */}
      <section id="iso" className="section" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="container">
          <div className="section-title-wrap">
            <span className="section-subtitle">Standards & Compliance</span>
            <h2 className="section-title">ISO Certifications</h2>
            <p className="section-description">We maintain rigorous processes to certify environmental safety and quality output.</p>
          </div>

          <div className="grid-2" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="glass-card" style={{ padding: '30px', background: '#FFFFFF', textAlign: 'center' }}>
              <Award size={44} color="var(--color-accent-green)" style={{ marginBottom: '15px' }} />
              <h3 style={{ fontSize: '18px', marginBottom: '10px' }}>ISO 9001:2015</h3>
              <p style={{ fontSize: '13px', color: 'var(--color-accent-green)', fontWeight: 700, marginBottom: '10px' }}>
                Quality Management System
              </p>
              <p style={{ fontSize: '13px', color: 'var(--color-text-light)', lineHeight: '1.5' }}>
                Ensures consistent design and manufacturing quality controls across all solvent and bio-based metal protective formulations.
              </p>
            </div>
            <div className="glass-card" style={{ padding: '30px', background: '#FFFFFF', textAlign: 'center' }}>
              <Award size={44} color="var(--color-accent-green)" style={{ marginBottom: '15px' }} />
              <h3 style={{ fontSize: '18px', marginBottom: '10px' }}>ISO 14001:2015</h3>
              <p style={{ fontSize: '13px', color: 'var(--color-accent-green)', fontWeight: 700, marginBottom: '10px' }}>
                Environmental Management System
              </p>
              <p style={{ fontSize: '13px', color: 'var(--color-text-light)', lineHeight: '1.5' }}>
                Certifies that our Jamshedpur chemical operations actively prevent waste discharge, reduce VOC emissions, and support renewable inputs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Responsive layout styles */}
      <style>{`
        @media (max-width: 768px) {
          .profile-layout-helper {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default AboutUs;
