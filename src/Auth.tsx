import React, { useState, useEffect } from 'react';
import LoginScreen from './components/auth/LoginScreen';
import { supabase } from './lib/supabase';
// Import the CSS that handles the background animations
import './components/auth/LoginScreen.css'; 

const BG_IMAGES = ['/images/campus1.jpg', '/images/campus2.jpg', '/images/campus3.jpg'];

function App() {
  const [session, setSession] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Slideshow Logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % BG_IMAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleLoginSuccess = (authSession: any, userProfile: any) => {
    setSession(authSession);
    setProfile(userProfile);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setProfile(null);
  };

  return (
    <div className="login-screen"> 
      {/* PERSISTENT BACKGROUND */}
      <div className="login-carousel">
        {BG_IMAGES.map((img, idx) => (
          <div 
            key={idx} 
            className={`carousel-image ${idx === currentImageIndex ? 'active' : ''}`}
            style={{ backgroundImage: `url(${img})` }} 
          />
        ))}
        <div className="carousel-overlay" />
      </div>

      {/* CONDITIONAL CONTENT */}
      {!session ? (
        <LoginScreen onLogin={handleLoginSuccess} />
      ) : (
        <div className="dashboard-container" style={{ position: 'relative', zIndex: 10, padding: '40px', color: 'white', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <header style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '20px' }}>
            <div>
              <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: 'bold' }}>ICCP Control Plane</h1>
              <p style={{ margin: '5px 0 0 0', opacity: 0.8 }}>Active Session: <strong>{profile?.role || 'User'}</strong> | {session.user.email}</p>
            </div>
            <button onClick={handleLogout} className="btn-primary-sleek" style={{ width: '100px', height: '40px' }}>Logout</button>
          </header>

          <main style={{ marginTop: '30px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', flexGrow: 1 }}>
            
            {/* LEFT COLUMN: Governance & Auditing */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              <div className="governance-card" style={{ background: 'rgba(26, 27, 30, 0.85)', backdropFilter: 'blur(12px)', padding: '24px', borderRadius: '16px', border: '1px solid rgba(0, 68, 142, 0.5)' }}>
                <h3 style={{ marginTop: 0 }}>Policy Enforcement Demonstration</h3>
                <p style={{ color: '#ccc', fontSize: '0.9rem' }}>Testing "student-emails" access under FERPA sensitivity.</p>
                
                <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                  <button 
                    onClick={() => alert("Simulating Context Packet Generation...")}
                    className="btn-primary-sleek" 
                    style={{ background: '#00448e', padding: '12px 24px' }}
                  >
                    Generate Context Packet
                  </button>
                </div>
              </div>

              <section style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '12px' }}>
                <h3 style={{ marginTop: 0 }}>Audit Logging</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px', fontSize: '0.8rem' }}>
                  <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '1px solid #444', color: '#888' }}>
                      <th style={{ paddingBottom: '10px' }}>Trace ID</th>
                      <th style={{ paddingBottom: '10px' }}>Resource</th>
                      <th style={{ paddingBottom: '10px' }}>Decision</th>
                      <th style={{ paddingBottom: '10px' }}>Timestamp</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid #222' }}>
                      <td style={{ padding: '12px 0' }}>req_882x...</td>
                      <td>student-grades</td>
                      <td style={{ color: '#4caf50', fontWeight: 'bold' }}>PERMIT</td>
                      <td>Just now</td>
                    </tr>
                  </tbody>
                </table>
              </section>
            </div>

            {/* RIGHT COLUMN: AI Overview & Priorities (Mockup Implementation) */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '1fr 1.2fr', 
              gap: '0', 
              background: 'rgba(10, 11, 14, 0.9)', 
              borderRadius: '16px', 
              overflow: 'hidden', 
              border: '1px solid rgba(255,255,255,0.05)',
              maxHeight: '80vh'
            }}>
              
              {/* Priorities Sidebar */}
              <div style={{ borderRight: '1px solid #333', padding: '20px', overflowY: 'auto' }}>
                <h4 style={{ margin: '0 0 20px 0', fontSize: '1.1rem' }}>
                  Priorities <span style={{ color: '#666', fontWeight: 'normal' }}>| Inbox</span>
                </h4>
                
                {/* Priority Item 1 */}
                <div style={{ border: '1px solid #ff4d4d', padding: '12px', borderRadius: '10px', marginBottom: '15px', background: 'rgba(255, 77, 77, 0.05)' }}>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <span style={{ color: '#ff4d4d', border: '1px solid #ff4d4d', borderRadius: '50%', minWidth: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 'bold' }}>1</span>
                    <div style={{ fontSize: '0.85rem' }}>
                      <strong style={{ display: 'block', marginBottom: '4px' }}>FAFSA funding</strong>
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '0.65rem', border: '1px solid #555', padding: '2px 6px', borderRadius: '4px', textTransform: 'lowercase' }}>solve and respond ✨</span>
                        <span style={{ color: '#ff4d4d', fontSize: '0.7rem' }}>35% of emails</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Priority Item 2 */}
                <div style={{ border: '1px solid #ffa500', padding: '12px', borderRadius: '10px', marginBottom: '15px', background: 'rgba(255, 165, 0, 0.05)' }}>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <span style={{ color: '#ffa500', border: '1px solid #ffa500', borderRadius: '50%', minWidth: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 'bold' }}>2</span>
                    <div style={{ fontSize: '0.85rem' }}>
                      <strong style={{ display: 'block', marginBottom: '4px' }}>Registered classes not showing</strong>
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '0.65rem', border: '1px solid #555', padding: '2px 6px', borderRadius: '4px', textTransform: 'lowercase' }}>solve and respond ✨</span>
                        <span style={{ color: '#ffa500', fontSize: '0.7rem' }}>10% of emails</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Placeholder for Item 3 */}
                <div style={{ border: '1px solid #444', padding: '12px', borderRadius: '10px', opacity: 0.6 }}>
                   <div style={{ display: 'flex', gap: '12px' }}>
                    <span style={{ color: '#888', border: '1px solid #444', borderRadius: '50%', minWidth: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem' }}>3</span>
                    <span style={{ fontSize: '0.85rem' }}>Refund Check Inquiry</span>
                  </div>
                </div>
              </div>

              {/* AI Response Interaction Area */}
              <div style={{ display: 'flex', flexDirection: 'column', padding: '20px', background: 'rgba(0,0,0,0.2)' }}>
                <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: '#555', textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🤖</div>
                  <p style={{ fontSize: '0.85rem', maxWidth: '200px' }}>Select an inquiry to generate an automated governance-aware response.</p>
                </div>
                
                {/* Modern Pill Input (Matches Mockup) */}
                <div style={{ 
                  background: '#d1e7e5', // Light teal from mockup
                  borderRadius: '30px', 
                  padding: '8px 15px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px',
                  marginTop: '20px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.4)'
                }}>
                  <input 
                    type="text" 
                    placeholder="Type in your response" 
                    style={{ background: 'transparent', border: 'none', flexGrow: 1, outline: 'none', color: '#222', fontSize: '0.9rem', padding: '8px 0' }}
                  />
                  <div style={{ display: 'flex', gap: '12px', color: '#446', fontSize: '1.1rem' }}>
                    <span style={{ cursor: 'pointer' }}>📋</span>
                    <span style={{ cursor: 'pointer' }}>🎙️</span>
                    <span style={{ cursor: 'pointer' }}>📊</span>
                    <button style={{ background: '#002c5f', border: 'none', color: 'white', borderRadius: '50%', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                      ➤
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </main>
        </div>
      )}
    </div>
  );
}

export default App;