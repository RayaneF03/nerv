import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import useAlertasTempoReal from '@/hooks/useAlertasTempoReal.jsx';
import Layout from '@/components/Layout';
import LayoutAdmin from '@/components/LayoutAdmin';

// Escolhe o layout com base no perfil escolhido no cadastro.
// admin  -> LayoutAdmin (centro de comando)
// demais -> Layout (sidebar do funcionário)
export default function RoleLayout() {
  const [user, setUser] = useState(null);
  useAlertasTempoReal();

  useEffect(() => {
    base44.auth
      .me()
      .then(setUser)
      .catch(() => setUser({ perfil: 'funcionario' }));
  }, []);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-primary" />
      </div>
    );
  }

  return user.perfil === 'admin' ? <LayoutAdmin /> : <Layout />;
}