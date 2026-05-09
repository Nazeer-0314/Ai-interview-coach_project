function Badge({ type, label }) {
  const styles = {
    role: {
      background: 'rgba(99,102,241,0.15)',
      color: 'var(--primary)',
    },
    difficulty: {
      background: 'rgba(245,158,11,0.15)',
      color: 'var(--warning)',
    },
  };

  const s = styles[type] || styles.role;

  return (
    <span style={{
      fontSize: '10px',
      padding: '2px 8px',
      borderRadius: '20px',
      fontWeight: '500',
      background: s.background,
      color: s.color,
    }}>
      {label}
    </span>
  );
}

export default Badge;