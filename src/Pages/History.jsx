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

function History() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);
  const [filter, setFilter] = useState('All');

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

  const roles = ['All', ...new Set(results.map(r => r.role))];

  const filtered = filter === 'All'
    ? results
    : results.filter(r => r.role === filter);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      <Sidebar />

      <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>

        {/* Header */}
        <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>
          History
        </div>
        <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '20px' }}>
          All your past interview attempts
        </div>

        {/* Filter Tabs */}
        <div style={{
          display: 'flex',
          gap: '8px',
          marginBottom: '16px',
          flexWrap: 'wrap'
        }}>
          {roles.map((role) => (
            <button
              key={role}
              onClick={() => setFilter(role)}
              style={{
                padding: '5px 14px',
                fontSize: '11px',
                borderRadius: '20px',
                cursor: 'pointer',
                border: '1px solid var(--border)',
                background: filter === role ? 'var(--primary)' : 'transparent',
                color: filter === role ? 'white' : 'var(--muted)',
              }}>
              {role}
            </button>
          ))}
        </div>

        {/* Results */}
        {loading ? (
          <div style={{ fontSize: '12px', color: 'var(--muted)', padding: '20px 0' }}>
            Loading history...
          </div>
        ) : filtered.length === 0 ? (
          <div style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            padding: '32px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '28px', marginBottom: '8px' }}>🎯</div>
            <div style={{ fontSize: '13px', fontWeight: '500', marginBottom: '4px' }}>
              No interviews yet
            </div>
            <div style={{ fontSize: '11px', color: 'var(--muted)', marginBottom: '16px' }}>
              Complete your first interview to see history here
            </div>
            <button onClick={() => navigate('/interview')} style={{
              background: 'var(--primary)',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              padding: '8px 16px',
              fontSize: '11px',
              cursor: 'pointer'
            }}>
              Start Interview
            </button>
          </div>
        ) : (
          filtered.map((r, i) => (
            <div key={i} style={{
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              marginBottom: '10px',
              overflow: 'hidden'
            }}>
              {/* Row */}
              <div
                onClick={() => setExpanded(expanded === i ? null : i)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 14px',
                  cursor: 'pointer'
                }}>

                {/* Score */}
                <div style={{
                  fontSize: '14px',
                  fontWeight: '700',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  ...scoreBadgeStyle(r.score)
                }}>
                  {r.score}
                </div>

                {/* Question + meta */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontSize: '12px',
                    marginBottom: '3px',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}>
                    {r.questionText}
                  </div>
                  <div style={{ fontSize: '10px', color: 'var(--muted)' }}>
                    {r.role} · {r.difficulty} · {new Date(r.createdAt).toLocaleDateString()}
                  </div>
                </div>

                {/* Expand arrow */}
                <div style={{ fontSize: '10px', color: 'var(--muted)', flexShrink: 0 }}>
                  {expanded === i ? '▲' : '▼'}
                </div>
              </div>

              {/* Expanded Detail */}
              {expanded === i && (
                <div style={{
                  borderTop: '1px solid var(--border)',
                  padding: '14px',
                }}>

                  {/* Strengths */}
                  <div style={{ marginBottom: '12px' }}>
                    <div style={{
                      fontSize: '10px',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      color: 'var(--success)',
                      marginBottom: '6px'
                    }}>
                      Strengths
                    </div>
                    {r.strengths?.map((s, j) => (
                      <div key={j} style={{
                        fontSize: '11px',
                        color: 'var(--text)',
                        padding: '2px 0',
                        display: 'flex',
                        gap: '6px'
                      }}>
                        <span style={{ color: 'var(--success)' }}>•</span> {s}
                      </div>
                    ))}
                  </div>

                  {/* Improvements */}
                  <div style={{ marginBottom: '12px' }}>
                    <div style={{
                      fontSize: '10px',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      color: 'var(--warning)',
                      marginBottom: '6px'
                    }}>
                      Improvements
                    </div>
                    {r.improvements?.map((imp, j) => (
                      <div key={j} style={{
                        fontSize: '11px',
                        color: 'var(--text)',
                        padding: '2px 0',
                        display: 'flex',
                        gap: '6px'
                      }}>
                        <span style={{ color: 'var(--warning)' }}>•</span> {imp}
                      </div>
                    ))}
                  </div>

                  {/* Your Answer */}
                  <div style={{ marginBottom: '12px' }}>
                    <div style={{
                      fontSize: '10px',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      color: 'var(--muted)',
                      marginBottom: '6px'
                    }}>
                      Your Answer
                    </div>
                    <div style={{
                      fontSize: '11px',
                      color: 'var(--text)',
                      lineHeight: '1.6',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid var(--border)',
                      borderRadius: '6px',
                      padding: '8px'
                    }}>
                      {r.answer}
                    </div>
                  </div>

                  {/* Ideal Answer */}
                  <div>
                    <div style={{
                      fontSize: '10px',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      color: 'var(--muted)',
                      marginBottom: '6px'
                    }}>
                      Ideal Answer
                    </div>
                    <div style={{
                      fontSize: '11px',
                      color: 'var(--text)',
                      lineHeight: '1.6',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid var(--border)',
                      borderRadius: '6px',
                      padding: '8px'
                    }}>
                      {r.idealAnswer}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default History;