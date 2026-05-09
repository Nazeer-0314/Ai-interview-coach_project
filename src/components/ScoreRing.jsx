function ScoreRing({ score, max = 10 }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius; // ~213.6
  const filled = (score / max) * circumference;
  const offset = circumference - filled;

  const color =
    score >= 8 ? 'var(--success)' :
    score >= 5 ? 'var(--warning)' :
    'var(--error)';

  return (
    <div style={{ textAlign: 'center', marginBottom: '16px' }}>
      <div style={{ position: 'relative', width: '80px', height: '80px', margin: '0 auto' }}>

        <svg width="80" height="80" viewBox="0 0 80 80"
          style={{ transform: 'rotate(-90deg)' }}>
          {/* Background circle */}
          <circle
            cx="40" cy="40" r={radius}
            fill="none"
            stroke="var(--border)"
            strokeWidth="6"
          />
          {/* Score arc */}
          <circle
            cx="40" cy="40" r={radius}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>

        {/* Score number in center */}
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '22px',
          fontWeight: '700',
          color: color
        }}>
          {score}
        </div>
      </div>
      <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '4px' }}>
        out of {max}
      </div>
    </div>
  );
}

export default ScoreRing;