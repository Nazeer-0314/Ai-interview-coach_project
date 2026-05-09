import { useNavigate, useLocation } from 'react-router-dom';

function Sidebar({ subtitle }) {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Start Interview', path: '/interview' },
    { label: 'History', path: '/history' },
  ];

  return (
    <div style={{
      width: '200px',
      minWidth: '200px',
      background: 'var(--card)',
      borderRight: '1px solid var(--border)',
      padding: '16px 0',
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh'
    }}>

      {/* Logo */}
      <div style={{
        padding: '0 16px 16px',
        borderBottom: '1px solid var(--border)',
        marginBottom: '8px'
      }}>
        <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--primary)' }}>
          ◆ Interview Coach
        </div>
        <div style={{ fontSize: '10px', color: 'var(--muted)' }}>
          {subtitle || 'AI-Powered Practice'}
        </div>
      </div>

      {/* Nav Items */}
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <div
            key={item.path}
            onClick={() => navigate(item.path)}
            style={{
              padding: '8px 16px',
              fontSize: '12px',
              color: isActive ? 'var(--text)' : 'var(--muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: isActive ? 'rgba(99,102,241,0.12)' : 'transparent',
              borderRight: isActive ? '2px solid var(--primary)' : '2px solid transparent',
            }}
          >
            <div style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: 'currentColor',
              flexShrink: 0
            }} />
            {item.label}
          </div>
        );
      })}

      {/* Bottom user info */}
      <div style={{ marginTop: 'auto', padding: '16px' }}>
        <div style={{ fontSize: '11px', color: 'var(--muted)' }}>Signed in as</div>
        <div style={{ fontSize: '12px', fontWeight: '500', marginTop: '2px' }}>
          dev@example.com
        </div>
      </div>
    </div>
  );
}

export default Sidebar;