import React, { type ReactNode } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useHistory } from '@docusaurus/router';

export default function AuthNavbarItem(): ReactNode {
  const { user, logout } = useAuth();
  const history          = useHistory();

  const handleLogout = () => {
    logout();
    history.push('/login');
  };

  if (user) {
    return (
      <div style={styles.wrapper}>
        <span style={styles.username}>👋 {user.name}</span>
        <button onClick={handleLogout} style={styles.logoutBtn}>
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <button onClick={() => history.push('/login')} style={styles.loginBtn}>
      Sign In
    </button>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    display:    'flex',
    alignItems: 'center',
    gap:        '12px',
  },
  username: {
    fontSize:   '14px',
    fontWeight: '600',
    color:      '#333',
  },
  loginBtn: {
    backgroundColor: '#2e86de',
    color:           '#fff',
    padding:         '8px 18px',
    border:          'none',
    borderRadius:    '8px',
    fontSize:        '14px',
    fontWeight:      '600',
    cursor:          'pointer',
  },
  logoutBtn: {
    backgroundColor: '#f0f0f0',
    color:           '#333',
    padding:         '8px 18px',
    border:          'none',
    borderRadius:    '8px',
    fontSize:        '14px',
    fontWeight:      '600',
    cursor:          'pointer',
  },
};