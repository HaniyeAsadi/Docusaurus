import React from 'react';
import Layout from '@theme/Layout';
import ProtectedPage from '../components/ProtectedPage';
import { ROLES } from '../config/roles';
import { useAuth } from '../context/AuthContext';

export default function EditorPanel() {
  const { user } = useAuth();

  return (
    <Layout title="Editor Panel">
      <ProtectedPage allowedRoles={[ROLES.ADMIN, ROLES.EDITOR]}>
        <div style={styles.wrapper}>
          <h1>🟡 Editor Panel</h1>
          <p>Welcome, <strong>{user?.name}</strong>!</p>
          <p>This page is visible to <strong>Admins</strong> and <strong>Editors</strong>.</p>

          <div style={styles.infoBox}>
            <p>✅ You can: Read, Write</p>
          </div>
        </div>
      </ProtectedPage>
    </Layout>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    padding:  '40px',
    maxWidth: '800px',
    margin:   '0 auto',
  },
  infoBox: {
    backgroundColor: '#fffdf0',
    border:          '1px solid #ccaa00',
    borderRadius:    '8px',
    padding:         '16px',
    marginTop:       '16px',
  },
};