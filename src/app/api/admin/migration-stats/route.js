import { NextResponse } from 'next/server';
import { isAdminRequest } from '@/lib/adminAuth';
import { createServiceRoleClient } from '@/lib/supabaseAdmin';

/**
 * Live migration totals from public.admin_migration_stats.
 * Auth: httpOnly admin session cookie.
 */
export async function GET() {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const admin = createServiceRoleClient();
  if (!admin) {
    return NextResponse.json(
      { error: 'Server misconfigured: SUPABASE_SERVICE_ROLE_KEY ontbreekt.' },
      { status: 500 }
    );
  }

  const { data, error } = await admin.from('admin_migration_stats').select('*').maybeSingle();
  if (error) {
    const missing = /admin_migration_stats|schema cache|does not exist/i.test(error.message || '');
    return NextResponse.json(
      {
        error: missing
          ? 'Voer supabase/DELETE_HISTORICAL_ADMINISTRATION.sql uit. De totalenview bestaat nog niet.'
          : error.message,
      },
      { status: missing ? 503 : 500 }
    );
  }

  return NextResponse.json({
    accountsWithOnlineAdmin: data?.accounts_with_online_admin ?? 0,
    accountsDeleted: data?.accounts_deleted ?? 0,
    remainingInvoices: data?.remaining_invoices ?? 0,
    progressPct: data?.progress_pct ?? 0,
  });
}
