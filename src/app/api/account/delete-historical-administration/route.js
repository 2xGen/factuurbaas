import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

const ADMIN_TABLES = ['invoices', 'quotes', 'clients', 'time_entries', 'incomes', 'expenses'];

function userClient(url, anonKey, token) {
  return createClient(url, anonKey, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

async function remainingRows(client, userId) {
  const counts = await Promise.all(
    ADMIN_TABLES.map((table) =>
      client.from(table).select('id', { count: 'exact', head: true }).eq('user_id', userId)
    )
  );
  return counts.reduce((sum, result) => sum + (result.count || 0), 0);
}

async function removeOwnLogos(client, userId) {
  const { data: files, error } = await client.storage.from('user-logos').list(userId);
  if (error) throw error;
  if (!files?.length) return;
  const paths = files.filter((file) => file?.name).map((file) => `${userId}/${file.name}`);
  if (!paths.length) return;
  const { error: removeError } = await client.storage.from('user-logos').remove(paths);
  if (removeError) throw removeError;
  const { data: left, error: listError } = await client.storage.from('user-logos').list(userId);
  if (listError) throw listError;
  if (left?.some((file) => file?.name)) {
    throw new Error('Logo staat nog in de opslag.');
  }
}

/**
 * Deletes the signed-in user's historical online administration after they
 * confirm a saved file. Does not delete the account.
 */
export async function POST(request) {
  const authHeader = request.headers.get('authorization') || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }
  if (body?.confirmed !== true) {
    return NextResponse.json(
      { error: 'Bevestig eerst dat je het administratiebestand hebt opgeslagen en gecontroleerd.' },
      { status: 400 }
    );
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !anonKey) {
    return NextResponse.json({ error: 'Server misconfigured' }, { status: 500 });
  }

  const client = userClient(supabaseUrl, anonKey, token);
  const {
    data: { user },
    error: userError,
  } = await client.auth.getUser(token);
  if (userError || !user) {
    return NextResponse.json({ error: 'Invalid session' }, { status: 401 });
  }

  const { data: deletionId, error: deleteError } = await client.rpc('delete_own_historical_administration');
  if (deleteError || !deletionId) {
    const missing = /delete_own_historical_administration|schema cache|does not exist/i.test(
      deleteError?.message || ''
    );
    return NextResponse.json(
      {
        error: missing
          ? 'Verwijderen is nog niet beschikbaar. De databasefunctie moet eerst worden uitgevoerd.'
          : deleteError?.message || 'Verwijderen is niet gelukt.',
      },
      { status: missing ? 503 : 500 }
    );
  }

  try {
    await removeOwnLogos(client, user.id);
    const left = await remainingRows(client, user.id);
    if (left > 0) throw new Error('Er staan nog administratieve gegevens online.');
    const { data: profile, error: profileError } = await client
      .from('profiles')
      .select('id, logo_url, referral_code')
      .eq('id', user.id)
      .maybeSingle();
    if (profileError) throw profileError;
    if (!profile?.id) throw new Error('Account niet gevonden na verwijderen.');
    if (profile.logo_url) throw new Error('Het logo staat nog online.');

    const { error: completeError } = await client.rpc('complete_historical_admin_deletion', {
      p_id: deletionId,
    });
    if (completeError) throw completeError;

    const { data: record, error: recordError } = await client
      .from('historical_admin_deletions')
      .select('status')
      .eq('id', deletionId)
      .maybeSingle();
    if (recordError || record?.status !== 'completed') {
      throw new Error('Verwijderen is niet bevestigd.');
    }
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Verwijderen is niet volledig gelukt.' },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
