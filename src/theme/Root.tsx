import React, { type ReactNode } from 'react';
import { AuthProvider } from '../context/AuthContext';
import {UnitProvider} from '../context/UnitContext';

export default function Root({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <UnitProvider>
        {children}
      </UnitProvider>
    </AuthProvider>
  );
}