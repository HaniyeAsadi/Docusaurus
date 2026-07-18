import React, { useState, type FormEvent } from 'react';
import Layout from '@theme/Layout';
import { useAuth } from '../context/AuthContext';
import { Redirect, useHistory } from '@docusaurus/router';

export default function LoginPage() {
  const { login, user } = useAuth();
  const history         = useHistory();

  const [username,  setUsername]  = useState<string>('');
  const [password,  setPassword]  = useState<string>('');
  const [error,     setError]     = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  if (user) return <Redirect to="/" />;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    const result = login(username, password);
    setIsLoading(false);

    if (result.success) {
      history.push('/');
    } else {
      setError(result.message ?? 'An error occurred');
    }
  };

  return (
    <div>
      <div style={styles.wrapper}>
        <div style={styles.card}>

          {/* Header */}
          <div style={styles.header}>
            <h1 style={styles.title}>Welcome Back</h1>
            <p style={styles.subtitle}>Sign in to your account to continue</p>
          </div>

          {/* Error Box */}
          {error && (
            <div style={styles.errorBox}>
              <span style={styles.errorIcon}>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} style={styles.form}>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                style={styles.input}
                autoComplete="username"
                autoFocus
              />
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.label}>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                style={styles.input}
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              style={{
                ...styles.button,
                opacity: isLoading ? 0.7 : 1,
                cursor:  isLoading ? 'not-allowed' : 'pointer',
              }}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    display:         'flex',
    justifyContent:  'center',
    alignItems:      'center',
    minHeight:       'calc(100vh - 60px)',
    backgroundColor: '#f5f6f7',
    padding:         '20px',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius:    '12px',
    padding:         '40px',
    width:           '100%',
    maxWidth:        '420px',
    boxShadow:       '0 4px 24px rgba(0,0,0,0.08)',
  },
  header: {
    textAlign:    'center',
    marginBottom: '32px',
  },
  title: {
    fontSize:   '28px',
    fontWeight: '700',
    margin:     '0 0 8px 0',
    color:      '#1a1a2e',
  },
  subtitle: {
    fontSize: '14px',
    color:    '#666',
    margin:   0,
  },
  errorBox: {
    display:         'flex',
    alignItems:      'center',
    gap:             '8px',
    backgroundColor: '#fff0f0',
    border:          '1px solid #ffcccc',
    borderRadius:    '8px',
    padding:         '12px 16px',
    marginBottom:    '20px',
    fontSize:        '14px',
    color:           '#cc0000',
  },
  errorIcon: {
    fontSize: '16px',
  },
  form: {
    display:       'flex',
    flexDirection: 'column',
    gap:           '20px',
  },
  fieldGroup: {
    display:       'flex',
    flexDirection: 'column',
    gap:           '6px',
  },
  label: {
    fontSize:   '14px',
    fontWeight: '600',
    color:      '#333',
  },
  input: {
    padding:      '10px 14px',
    borderRadius: '8px',
    border:       '1px solid #ddd',
    fontSize:     '15px',
    outline:      'none',
    transition:   'border 0.2s',
    width:        '100%',
    boxSizing:    'border-box',
  },
  button: {
    backgroundColor: '#2e86de',
    color:           '#fff',
    padding:         '12px',
    border:          'none',
    borderRadius:    '8px',
    fontSize:        '16px',
    fontWeight:      '600',
    marginTop:       '8px',
    transition:      'background 0.2s',
  },
};