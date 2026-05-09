function FeedbackCard({ variant = 'neutral', title, items }) {
  const styles = {
    green: {
      background: 'rgba(34,197,94,0.08)',
      border: '1px solid rgba(34,197,94,0.2)',
      titleColor: 'var(--success)',
    },
    amber: {
      background: 'rgba(245,158,11,0.08)',
      border: '1px solid rgba(245,158,11,0.2)',
      titleColor: 'var(--warning)',
    },
    neutral: {
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid var(--border)',
      titleColor: 'var(--muted)',
    },
  };

  const s = styles[variant];

  return (
    <div style={{
      borderRadius: '8px',
      padding: '12px',
      marginBottom: '12px',
      background: s.background,
      border: s.border,
    }}>
      <div style={{
        fontSize: '11px',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        marginBottom: '8px',
        color: s.titleColor,
      }}>
        {title}
      </div>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {items.map((item, index) => (
          <li key={index} style={{
            fontSize: '11px',
            padding: '3px 0',
            color: 'var(--text)',
            display: 'flex',
            gap: '6px'
          }}>
            <span style={{ color: 'var(--muted)' }}>•</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FeedbackCard;