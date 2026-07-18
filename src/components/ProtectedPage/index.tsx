import React, { type ReactNode } from 'react';
import { Redirect } from '@docusaurus/router';
import { useAuth } from '../../context/AuthContext';

interface ProtectedPageProps {
  children:      ReactNode;
  allowedRoles?: string[];
}

const ProtectedPage = ({ children, allowedRoles = [] }: ProtectedPageProps) => {
  const { user, role, loading } = useAuth();

  console.log('ProtectedPage:', {
    user,
    role,
    allowedRoles
  });

  if (loading) {
    return (
      <div style={styles.loadingWrapper}>
        <p style={styles.loadingText}>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return <Redirect to="/login" />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(role ?? '')) {
    return <Redirect to="/unauthorized" />;
  }

  return <>{children}</>;
};

const styles: Record<string, React.CSSProperties> = {
  loadingWrapper: {
    display:        'flex',
    justifyContent: 'center',
    alignItems:     'center',
    height:         '100vh',
  },
  loadingText: {
    fontSize: 18,
    color:    '#888',
  },
};

export default ProtectedPage;