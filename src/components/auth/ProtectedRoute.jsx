'use client';

import React, { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import AppShell from '@/components/app/AppShell';
import { LocalAdminGate } from '@/components/localAdmin/LocalAdminGate';

const ProtectedRoute = ({ children, requireAccount = false }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && requireAccount && !user) {
      const next = pathname && pathname !== '/login' ? `?next=${encodeURIComponent(pathname)}` : '';
      router.replace(`/login${next}`);
    }
  }, [user, loading, router, pathname, requireAccount]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-xl font-semibold text-deep-blue">
        Authenticatie checken...
      </div>
    );
  }
  if (requireAccount && !user) {
    return null;
  }
  return (
    <AppShell>
      <LocalAdminGate>{children}</LocalAdminGate>
    </AppShell>
  );
};

export default ProtectedRoute;
