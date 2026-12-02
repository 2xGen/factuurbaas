import { NextResponse } from 'next/server';
import { isAdminRequest } from '@/lib/adminAuth';
import { createServiceRoleClient } from '@/lib/supabaseAdmin';

async function requireAdmin() {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const admin = createServiceRoleClient();
  if (!admin) {
    return NextResponse.json({ error: 'Service unavailable' }, { status: 503 });
  }
  return admin;
}

export async function GET() {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  const { data, error } = await admin
    .from('managed_blog_links')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data: data || [] });
}

export async function POST(request) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const title = String(body?.title || '').trim();
  const url = String(body?.url || '').trim();
  if (!title || !url) {
    return NextResponse.json({ error: 'Titel en URL zijn verplicht.' }, { status: 400 });
  }

  const { data, error } = await admin
    .from('managed_blog_links')
    .insert([{ title, url }])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}

export async function PATCH(request) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const id = body?.id;
  if (!id) return NextResponse.json({ error: 'id ontbreekt' }, { status: 400 });

  const { data, error } = await admin
    .from('managed_blog_links')
    .update({
      title: String(body.title || '').trim(),
      url: String(body.url || '').trim(),
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}

export async function DELETE(request) {
  const admin = await requireAdmin();
  if (admin instanceof NextResponse) return admin;

  const id = new URL(request.url).searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'id ontbreekt' }, { status: 400 });

  const { error } = await admin.from('managed_blog_links').delete().eq('id', id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
