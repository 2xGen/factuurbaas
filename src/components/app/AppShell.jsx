'use client';

import React, { useEffect, useState } from 'react';
import AppSidebar from '@/components/app/AppSidebar';
import { getAdminMeta, isLocalAdminEnabled, subscribeAdmin } from '@/lib/localAdmin/session';

export default function AppShell({ children }) {
  const [meta, setMeta] = useState(getAdminMeta);

  useEffect(() => subscribeAdmin(setMeta), []);

  const hideNav = isLocalAdminEnabled() && !meta.open;

  return (
    <div className="flex min-h-[calc(100vh-var(--header-height,5rem))] bg-[#f6f4f1]">
      {hideNav ? null : <AppSidebar />}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
