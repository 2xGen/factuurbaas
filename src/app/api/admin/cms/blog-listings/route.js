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
    .from('blog_post_listings')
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
  const external_url = String(body?.external_url || '').trim();
  const image_url = String(body?.image_url || '').trim() || null;
  if (!title || !external_url) {
    return NextResponse.json({ error: 'Titel en externe URL zijn verplicht.' }, { status: 400 });
  }

  const { data, error } = await admin
    .from('blog_post_listings')
    .insert([{ title, image_url, external_url, is_published: body?.is_published !== false }])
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

  const patch = { updated_at: new Date().toISOString() };
  if (body.title != null) patch.title = String(body.title).trim();
  if (body.external_url != null) patch.external_url = String(body.external_url).trim();
  if (body.image_url !== undefined) patch.image_url = String(body.image_url || '').trim() || null;
  if (body.is_published != null) patch.is_published = Boolean(body.is_published);

  const { data, error } = await admin
    .from('blog_post_listings')
    .update(patch)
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

  const { error } = await admin.from('blog_post_listings').delete().eq('id', id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
