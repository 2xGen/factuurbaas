import { NextResponse } from 'next/server';
import { isAdminRequest } from '@/lib/adminAuth';
import { createServiceRoleClient } from '@/lib/supabaseAdmin';

const ALLOWED_TABLES = new Set([
  'invoice_creations_log',
  'factuurbaas_offertes_created',
  'factuurbaas_btw_berekeningen',
  'factuurbaas_uurtarief_calculator',
  'factuurbaas_uurtarief_naar_inkomen',
  'factuurbaas_factuurnummer_generator',
  'factuurbaas_marge_calculator',
  'factuurbaas_betaaltermijn_calculator',
  'factuurbaas_kor_calculator',
]);

export async function GET(request) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const admin = createServiceRoleClient();
  if (!admin) {
    return NextResponse.json({ error: 'Service unavailable' }, { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const table = searchParams.get('table') || '';
  const statsRpc = searchParams.get('statsRpc') || '';

  if (!ALLOWED_TABLES.has(table)) {
    return NextResponse.json({ error: 'Invalid table' }, { status: 400 });
  }

  const { data: logs, error: logsError } = await admin
    .from(table)
    .select('id, created_at')
    .order('created_at', { ascending: false })
    .limit(100);

  if (logsError) return NextResponse.json({ error: logsError.message }, { status: 500 });

  let statsData = [];
  if (statsRpc && /^get_[a-z0-9_]+_stats$/.test(statsRpc)) {
    const { data, error } = await admin.rpc(statsRpc);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    statsData = data || [];
  }

  return NextResponse.json({ logs: logs || [], stats: statsData });
}
