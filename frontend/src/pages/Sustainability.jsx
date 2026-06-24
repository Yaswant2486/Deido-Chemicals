import React from 'react';
import { Leaf, Wind, Sun, Award, Globe, HelpCircle, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Sustainability = () => {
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
          <h1 style={{ color: '#FFFFFF', fontSize: '38px', fontWeight: 800, marginBottom: '10px' }}>Sustainability at Deido</h1>
          <p style={{ color: 'var(--color-accent-green)', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '13px', fontWeight: 700 }}>
            Safeguarding Metals. Preserving the Ecosystem.
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <span className="section-subtitle">Our Philosophy</span>
              <h2 style={{ fontSize: '32px', marginBottom: '20px', color: 'var(--color-primary)' }}>
                Green Chemistry for Industrial Growth
              </h2>
              <p style={{ color: 'var(--color-text-light)', fontSize: '15px', marginBottom: '16px', lineHeight: '1.7' }}>
                Historically, rust preventives have relied on heavily aromatic petroleum solvents that evaporate to release VOCs (Volatile Organic Compounds) into the atmosphere. Deido Chemicals is changing this paradigm.
              </p>
              <p style={{ color: 'var(--color-text-light)', fontSize: '15px', marginBottom: '24px', lineHeight: '1.7' }}>
                We actively formulate bio-based anti-rust oils derived from renewable vegetable esters. These formulations provide identical salt spray corrosion protection while boasting up to 92% biodegradability and removing toxic chlorinated or barium-based additives.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <Award size={20} color="var(--color-accent-green)" />
                  <div>
                    <strong style={{ display: 'block', fontSize: '14px', color: 'var(--color-primary)' }}>VOC Reduction</strong>
                    <span style={{ fontSize: '12px', color: 'var(--color-text-light)' }}>Minimizing organic emissions in factories.</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <Globe size={20} color="var(--color-accent-green)" />
                  <div>
                    <strong style={{ display: 'block', fontSize: '14px', color: 'var(--color-primary)' }}>Non-Toxic</strong>
                    <span style={{ fontSize: '12px', color: 'var(--color-text-light)' }}>Barium and halogen-free compounds.</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div style={{
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.05), rgba(10, 37, 64, 0.05))',
                padding: '40px',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--color-border)',
                position: 'relative'
              }}>
                <Leaf size={60} color="var(--color-accent-green)" style={{ opacity: 0.15, position: 'absolute', right: '30px', top: '30px' }} />
                <h3 style={{ fontSize: '20px', marginBottom: '16px', color: 'var(--color-primary)' }}>
                  Decarbonization Goals
                </h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', listStyle: 'none', fontSize: '14px', color: 'var(--color-text)' }}>
                  <li style={{ display: 'flex', gap: '10px' }}>
                    <ShieldCheck size={18} color="var(--color-accent-green)" style={{ flexShrink: 0 }} />
                    <span>Reduce scope 1 emissions in Jamshedpur plant by 30% by 2028.</span>
                  </li>
                  <li style={{ display: 'flex', gap: '10px' }}>
                    <ShieldCheck size={18} color="var(--color-accent-green)" style={{ flexShrink: 0 }} />
                    <span>Source 50% of plant electricity from on-site solar arrays by next year.</span>
                  </li>
                  <li style={{ display: 'flex', gap: '10px' }}>
                    <ShieldCheck size={18} color="var(--color-accent-green)" style={{ flexShrink: 0 }} />
                    <span>Provide fully recyclable packaging drums across domestic lines.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Green Energy Lubrication Support */}
      <section className="section" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="container">
          <div className="section-title-wrap">
            <span className="section-subtitle">Supporting Clean Energy</span>
            <h2 className="section-title">Lubricating the Renewable Infrastructure</h2>
            <p className="section-description">
              Our specialty division manufactures lubricants specifically engineered to support green energy generation.
            </p>
          </div>

          <div className="grid-2">
            {/* Wind Energy */}
            <div className="glass-card" style={{ padding: '35px', background: '#FFFFFF' }}>
              <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{
                  backgroundColor: 'rgba(16, 185, 129, 0.1)',
                  padding: '10px',
                  borderRadius: 'var(--radius-sm)',
                  color: 'var(--color-accent-green)'
                }}>
                  <Wind size={24} />
                </div>
                <h3 style={{ fontSize: '20px', color: 'var(--color-primary)' }}>Wind Turbine Gearbox Solutions</h3>
              </div>
              <p style={{ color: 'var(--color-text-light)', fontSize: '14px', marginBottom: '16px', lineHeight: '1.6' }}>
                Offshore and onshore wind turbines operate in severe, moisture-laden atmospheric conditions. Our **Deido TurbineGuard-GE** synthetic oils provide high viscosity indices and rapid water separation to prevent micropitting and internal rust, guaranteeing continuous turbine rotation.
              </p>
              <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-accent-green)' }}>
                Guarantees up to 7 years operational drain interval.
              </span>
            </div>

            {/* Solar Actuators */}
            <div className="glass-card" style={{ padding: '35px', background: '#FFFFFF' }}>
              <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{
                  backgroundColor: 'rgba(16, 185, 129, 0.1)',
                  padding: '10px',
                  borderRadius: 'var(--radius-sm)',
                  color: 'var(--color-accent-green)'
                }}>
                  <Sun size={24} />
                </div>
                <h3 style={{ fontSize: '20px', color: 'var(--color-primary)' }}>Solar PV Actuator Greases</h3>
              </div>
              <p style={{ color: 'var(--color-text-light)', fontSize: '14px', marginBottom: '16px', lineHeight: '1.6' }}>
                Utility-scale solar tracker actuators tilt massive PV arrays throughout the day. The actuator gears are exposed to desert grit and temperature swings. Our biodegradable **Deido SolarAct-30** fluids prevent mechanical wear and rust while ensuring zero toxic leakage into soil.
              </p>
              <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-accent-green)' }}>
                Formulated to prevent dust-adhesion build-ups.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Local Community Impact */}
      <section className="section" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '700px' }}>
          <span className="section-subtitle">Local Jamshedpur Initiatives</span>
          <h2 style={{ fontSize: '32px', marginBottom: '20px', color: 'var(--color-primary)' }}>
            Empouring Jamshedpur's Green Transition
          </h2>
          <p style={{ color: 'var(--color-text-light)', fontSize: '15px', marginBottom: '30px', lineHeight: '1.7' }}>
            We work closely with localized civic societies in Jamshedpur to lead tree-planting drives near Dobo Road and the Subarnarekha riverbanks. Additionally, our 'Empty Drum Return Policy' allows manufacturing clients in Jharkhand to return containers for professional cleaning and re-use, removing metallic waste from landfill streams.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Partner With Our Eco-Program
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Sustainability;
