import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {
  const navigate = useNavigate();
  const { login, signup } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      if (isSignUp) {
        await signup(email, password);
      } else {
        await login(email, password);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <div style={{
      background: 'var(--bg)',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '28px',
        width: '280px'
      }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '18px' }}>
          <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--primary)' }}>
            ◆ AI Interview Coach
          </div>
        </div>

        <div style={{ fontSize: '16px', fontWeight: '600', marginBottom: '4px' }}>
          {isSignUp ? 'Create account' : 'Welcome back'}
        </div>
        <div style={{ fontSize: '11px', color: 'var(--muted)', marginBottom: '20px' }}>
          {isSignUp ? 'Sign up to get started' : 'Sign in to your account'}
        </div>

        {/* Error Message */}
        {error && (
          <div style={{
            fontSize: '11px',
            color: 'var(--error)',
            background: 'rgba(239,68,68,0.1)',
            border: '1px solid rgba(239,68,68,0.2)',
            borderRadius: '6px',
            padding: '8px 10px',
            marginBottom: '12px'
          }}>
            {error}
          </div>
        )}

        {/* Email */}
        <div style={{ marginBottom: '12px' }}>
          <label style={{ fontSize: '11px', color: 'var(--muted)', display: 'block', marginBottom: '4px' }}>
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            style={{
              width: '100%',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              padding: '8px 10px',
              fontSize: '12px',
              color: 'var(--text)',
              boxSizing: 'border-box',
              outline: 'none'
            }}
          />
        </div>

        {/* Password */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '11px', color: 'var(--muted)', display: 'block', marginBottom: '4px' }}>
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            style={{
              width: '100%',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              padding: '8px 10px',
              fontSize: '12px',
              color: 'var(--text)',
              boxSizing: 'border-box',
              outline: 'none'
            }}
          />
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            width: '100%',
            background: loading ? 'var(--border)' : 'var(--primary)',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            padding: '10px',
            fontSize: '12px',
            fontWeight: '500',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}>
          {loading ? 'Please wait...' : isSignUp ? 'Sign up' : 'Sign in'}
        </button>

        {/* Toggle Sign in / Sign up */}
        <div style={{ fontSize: '11px', color: 'var(--muted)', textAlign: 'center', marginTop: '14px' }}>
          {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
          <span
            style={{ color: 'var(--primary)', cursor: 'pointer' }}
            onClick={() => { setIsSignUp(!isSignUp); setError(''); }}>
            {isSignUp ? 'Sign in' : 'Sign up'}
          </span>
        </div>

      </div>
    </div>
  );
}

export default Login;