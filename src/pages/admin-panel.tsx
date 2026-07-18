// src/pages/admin-panel.tsx
import React from 'react';
import Layout from '@theme/Layout';
import ProtectedPage from '../components/ProtectedPage';
import { ROLES } from '../config/roles';
import { useAuth } from '../context/AuthContext';

export default function AdminPanel() {
  const { user } = useAuth();

  return (
    <Layout title="Admin Panel">
      <ProtectedPage allowedRoles={[ROLES.ADMIN]}>
        <div style={styles.wrapper}>
          <h1>🔴 Admin Panel</h1>
          <p>Welcome, <strong>{user?.name}</strong>!</p>
          <p>This page is only visible to <strong>Admins</strong>.</p>

          <div style={styles.infoBox}>
            <p>✅ You can: Read, Write, Delete, Manage Users</p>
          </div>
        </div>
      </ProtectedPage>
    </Layout>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    padding:   '40px',
    maxWidth:  '800px',
    margin:    '0 auto',
  },
  infoBox: {
    backgroundColor: '#f0fff0',
    border:          '1px solid #00cc00',
    borderRadius:    '8px',
    padding:         '16px',
    marginTop:       '16px',
  },
};