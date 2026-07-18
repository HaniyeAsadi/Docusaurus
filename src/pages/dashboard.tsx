import React from 'react';
import Layout from '@theme/Layout';
import ProtectedPage from '../components/ProtectedPage';
import { useAuth } from '../context/AuthContext';
import { PERMISSIONS, type Role } from '../config/roles';

export default function Dashboard() {
  const { user, role } = useAuth();

  return (
    <Layout title="Dashboard">
      <ProtectedPage allowedRoles={[]}>
        <div style={styles.wrapper}>
          <h1>🟢 Dashboard</h1>
          <p>Welcome, <strong>{user?.name}</strong>!</p>

          <div style={styles.roleBox}>
            <h3>Your Role: <strong>{role}</strong></h3>
            <h4>Your Permissions:</h4>
            <ul>
              {role && PERMISSIONS[role as Role]?.map((permission: string) => (
                <li key={permission}>✅ {permission}</li>
              ))}
            </ul>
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
  roleBox: {
    backgroundColor: '#f0f4ff',
    border:          '1px solid #aabbff',
    borderRadius:    '8px',
    padding:         '16px',
    marginTop:       '16px',
  },
};