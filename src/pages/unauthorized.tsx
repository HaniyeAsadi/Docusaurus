import React from 'react';
import Layout from '@theme/Layout';
import { useHistory } from '@docusaurus/router';
import { useAuth } from '../context/AuthContext';

export default function UnauthorizedPage() {
  const history    = useHistory();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    history.push('/login');
  };

  return (
    <Layout title="Access Denied">
      <div style={styles.wrapper}>
        <div style={styles.card}>
          <div style={styles.icon}>🔒</div>
          <h1 style={styles.title}>Access Denied</h1>
          <p style={styles.message}>
            You don't have permission to view this page.
            <br />
            Please contact your administrator if you think this is a mistake.
          </p>
          <div style={styles.actions}>
            <button onClick={() => history.goBack()} style={styles.secondaryBtn}>
              Go Back
            </button>
            <button onClick={() => history.push('/')} style={styles.primaryBtn}>
              Go to Home
            </button>
          </div>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Sign in with a different account
          </button>
        </div>
      </div>
    </Layout>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    display:        'flex',
    justifyContent: 'center',
    alignItems:     'center',
    minHeight:      'calc(100vh - 60px)',
    padding:        '20px',
    background:     '#f5f6f7',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius:    '12px',
    padding:         '48px 40px',
    maxWidth:        '480px',
    width:           '100%',
    textAlign:       'center',
    boxShadow:       '0 4px 24px rgba(0,0,0,0.08)',
  },
  icon: {
    fontSize:     '56px',
    marginBottom: '16px',
  },
  title: {
    fontSize:     '26px',
    fontWeight:   '700',
    color:        '#cc0000',
    marginBottom: '12px',
  },
  message: {
    color:        '#555',
    fontSize:     '15px',
    lineHeight:   '1.6',
    marginBottom: '32px',
  },
  actions: {
    display:        'flex',
    justifyContent: 'center',
    gap:            '12px',
    marginBottom:   '16px',
  },
  primaryBtn: {
    backgroundColor: '#2e86de',
    color:           '#fff',
    padding:         '10px 24px',
    border:          'none',
    borderRadius:    '8px',
    fontSize:        '15px',
    fontWeight:      '600',
    cursor:          'pointer',
  },
  secondaryBtn: {
    backgroundColor: '#f0f0f0',
    color:           '#333',
    padding:         '10px 24px',
    border:          'none',
    borderRadius:    '8px',
    fontSize:        '15px',
    fontWeight:      '600',
    cursor:          'pointer',
  },
  logoutBtn: {
    background:     'none',
    border:         'none',
    color:          '#2e86de',
    fontSize:       '14px',
    cursor:         'pointer',
    marginTop:      '8px',
    textDecoration: 'underline',
  },
};