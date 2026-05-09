import { useNavigate } from 'react-router-dom';

function Landing() {
  const navigate = useNavigate();

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', color: 'var(--text)' }}>

      {/* Navbar */}
      <nav style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '14px 24px',
        borderBottom: '1px solid var(--border)'
      }}>
        <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--primary)' }}>
          ◆ AI Interview Coach
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => navigate('/login')} style={{
            background: 'transparent',
            color: 'var(--text)',
            border: '1px solid var(--border)',
            borderRadius: '6px',
            padding: '6px 12px',
            fontSize: '11px',
            cursor: 'pointer'
          }}>
            Log in
          </button>
          <button onClick={() => navigate('/login')} style={{
            background: 'var(--primary)',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            padding: '6px 12px',
            fontSize: '11px',
            cursor: 'pointer'
          }}>
            Get started
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ textAlign: 'center', padding: '60px 20px 40px' }}>
        <h1 style={{ fontSize: '36px', fontWeight: '700', margin: '0 0 12px', lineHeight: '1.2' }}>
          Ace your next <br />
          <span style={{ color: 'var(--primary)' }}>technical interview</span>
        </h1>
        <p style={{
          fontSize: '14px',
          color: 'var(--muted)',
          maxWidth: '360px',
          margin: '0 auto 28px',
          lineHeight: '1.6'
        }}>
          Practice with an AI interviewer 24×7. Get instant feedback on your answers with voice + AI evaluation.
        </p>
        <button onClick={() => navigate('/dashboard')} style={{
          background: 'var(--primary)',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          padding: '12px 28px',
          fontSize: '13px',
          fontWeight: '500',
          cursor: 'pointer'
        }}>
          Start practicing free
        </button>

        {/* Feature Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '12px',
          maxWidth: '600px',
          margin: '32px auto 0'
        }}>
          {[
            { icon: '🎙️', title: 'Voice & Text input', desc: 'Answer by speaking or typing. Real-time transcript editing.' },
            { icon: '🧠', title: 'AI scoring', desc: 'Claude AI evaluates your answer with structured feedback.' },
            { icon: '📊', title: 'Progress tracking', desc: 'Dashboard with score history and improvement trends.' },
          ].map((f, i) => (
            <div key={i} style={{
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              padding: '16px',
              textAlign: 'left'
            }}>
              <div style={{ fontSize: '20px', marginBottom: '8px' }}>{f.icon}</div>
              <div style={{ fontSize: '12px', fontWeight: '600', marginBottom: '4px' }}>{f.title}</div>
              <div style={{ fontSize: '11px', color: 'var(--muted)', lineHeight: '1.4' }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Landing;