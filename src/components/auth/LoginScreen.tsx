import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import './LoginScreen.css';

const BG_IMAGES = ['/images/campus1.jpg', '/images/campus2.jpg', '/images/campus3.jpg'];

interface LoginScreenProps {
  onLogin: (session: any, profile: any) => void;
}

const LoginScreen = ({ onLogin }: LoginScreenProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [step, setStep] = useState<'login' | '2fa' | 'mfa-setup'>('login');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const [qrCode, setQrCode] = useState<string>('');
  const [factorId, setFactorId] = useState<string>('');
  const [authSession, setAuthSession] = useState<any>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % BG_IMAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handlePrimaryAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // --- RBAC Email Check for Hackathon Demo ---
    if (email.endsWith('@yahoo.com') || email.endsWith('@gmail.com')) {
      setError("Access Denied: Non-Institutional emails are prohibited by ICCP policies.");
      return;
    }

    setIsLoading(true);
    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password });
      if (authError) throw authError;
      setAuthSession(data);

      const { data: factors } = await supabase.auth.mfa.listFactors();
      const verifiedFactors = factors?.all.filter(f => f.status === 'verified');

      if (verifiedFactors && verifiedFactors.length > 0) {
        setStep('2fa');
      } else {
        const { data: enrollData, error: enrollError } = await supabase.auth.mfa.enroll({
          factorType: 'totp',
          issuer: 'ICCP-Gatekeeper',
          friendlyName: 'Primary Device'
        });
        if (enrollError) throw enrollError;
        setQrCode(enrollData.totp.qr_code);
        setFactorId(enrollData.id);
        setStep('mfa-setup');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const verifyMFA = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const { data: factors } = await supabase.auth.mfa.listFactors();
      const factor = factorId || factors?.all.find(f => f.status === 'verified')?.id;
      
      const { error: vError } = await supabase.auth.mfa.challengeAndVerify({
        factorId: factor || '',
        code: totpCode
      });
      if (vError) throw vError;

      // Fetch Profile for the ICCP Identity Scope
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authSession.user.id)
        .single();

      onLogin(authSession, profile);
    } catch (err: any) {
      setError("Security Code Verification Failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-screen">
      <div className="login-carousel">
        {BG_IMAGES.map((img, idx) => (
          <div key={idx} className={`carousel-image ${idx === currentImageIndex ? 'active' : ''}`}
            style={{ backgroundImage: `url(${img})` }} />
        ))}
        <div className="carousel-overlay" />
      </div>

      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <h1>ClearGate</h1>
            <p className="tagline">ICCP Responsible AI Connector</p>
          </div>

          <form onSubmit={step === 'login' ? handlePrimaryAuth : verifyMFA} className="login-form">
            {step === 'login' ? (
              <>
                <div className="form-group">
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="University Email (.edu)" required />
                </div>
                <div className="form-group">
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
                </div>
              </>
            ) : (
              <div className="form-group">
                {qrCode && <div className="qr-container"><img src={qrCode} alt="QR" /></div>}
                <input type="text" value={totpCode} className="code-input" maxLength={6} onChange={(e) => setTotpCode(e.target.value)} placeholder="000000" required />
              </div>
            )}
            
            {error && <div className="error-message">{error}</div>}
            
            <button type="submit" className="btn-primary-sleek" disabled={isLoading}>
              {isLoading ? 'Processing...' : step === 'login' ? 'Authenticate' : 'Verify Identity'}
            </button>
          </form>
          
          <div className="login-footer">
             <p className="copyright">Governance: Integrated Context Control Protocol (ICCP)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;