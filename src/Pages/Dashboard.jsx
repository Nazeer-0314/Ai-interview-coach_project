import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { getUserResults } from '../services/results';
import { useAuth } from '../context/AuthContext';

const scoreBadgeStyle = (score) => {
  if (score >= 8) return { background: 'rgba(34,197,94,0.15)', color: 'var(--success)' };
  if (score >= 5) return { background: 'rgba(245,158,11,0.15)', color: 'var(--warning)' };
  return { background: 'rgba(239,68,68,0.15)', color: 'var(--error)' };
};

function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      if (user) {
        const data = await getUserResults(user.uid);
        setResults(data);
      }
      setLoading(false);
    };
    fetchResults();
  }, [user]);

  const totalInterviews = results.length;
  const avgScore = results.length > 0
    ? (results.reduce((sum, r) => sum + r.score, 0) / results.length).toFixed(1)
    : '—';
  const bestScore = results.length > 0
    ? Math.max(...results.map(r => r.score))
    : '—';

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      <Sidebar />

      <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
          <div>
            <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>
              Dashboard
            </div>
            <div style={{ fontSize: '12px', color: 'var(--muted)' }}>
              Welcome back, {user?.email}
            </div>
          </div>
          <button onClick={handleLogout} style={{
            background: 'transparent',
            color: 'var(--muted)',
            border: '1px solid var(--border)',
            borderRadius: '6px',
            padding: '6px 12px',
            fontSize: '11px',
            cursor: 'pointer'
          }}>
            Log out
          </button>
        </div>

        {/* Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px', marginBottom: '24px' }}>
          {[
            { label: 'Total Interviews', value: totalInterviews, color: 'var(--text)' },
            { label: 'Average Score', value: avgScore, color: 'var(--warning)' },
            { label: 'Best Score', value: bestScore, color: 'var(--success)' },
          ].map((s, i) => (
            <div key={i} style={{
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              padding: '16px'
            }}>
              <div style={{
                fontSize: '10px',
                color: 'var(--muted)',
                marginBottom: '6px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                {s.label}
              </div>
              <div style={{ fontSize: '24px', fontWeight: '600', color: s.color }}>
                {s.value}
              </div>
            </div>
          ))}
        </div>

        {/* Recent Attempts */}
        <div style={{
          fontSize: '11px',
          color: 'var(--muted)',
          marginBottom: '10px',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>
          Recent attempts
        </div>

        {loading ? (
          <div style={{ fontSize: '12px', color: 'var(--muted)', padding: '20px 0' }}>
            Loading history...
          </div>
        ) : results.length === 0 ? (
          <div style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            padding: '24px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>🎯</div>
            <div style={{ fontSize: '13px', fontWeight: '500', marginBottom: '4px' }}>
              No interviews yet
            </div>
            <div style={{ fontSize: '11px', color: 'var(--muted)' }}>
              Start your first interview to see your results here
            </div>
          </div>
        ) : (
          results.slice(0, 8).map((r, i) => (
            <div key={i} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px 14px',
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              marginBottom: '8px'
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '12px', marginBottom: '2px' }}>
                  {r.questionText?.slice(0, 55)}...
                </div>
                <div style={{ fontSize: '10px', color: 'var(--muted)' }}>
                  {r.role} · {r.difficulty}
                </div>
              </div>
              <div style={{ fontSize: '10px', color: 'var(--muted)', whiteSpace: 'nowrap' }}>
                {new Date(r.createdAt).toLocaleDateString()}
              </div>
              <div style={{
                fontSize: '11px',
                fontWeight: '600',
                padding: '3px 10px',
                borderRadius: '20px',
                whiteSpace: 'nowrap',
                ...scoreBadgeStyle(r.score)
              }}>
                {r.score}/10
              </div>
            </div>
          ))
        )}

        <button onClick={() => navigate('/interview')} style={{
          marginTop: '20px',
          background: 'var(--primary)',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          padding: '10px 20px',
          fontSize: '12px',
          fontWeight: '500',
          cursor: 'pointer'
        }}>
          + Start New Interview
        </button>
      </div>
    </div>
  );
}

export default Dashboard;