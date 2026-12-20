'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, FilePlus2, FolderOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import { buildAccountExportPayload } from '@/lib/accountExport';
import { JORTT_URL } from '@/lib/affiliateLinks';
import { trackConsentEvent } from '@/lib/consentAnalytics';
import { resolveLogoForDisplay } from '@/lib/logoStorage';
import { validateMigrationFile } from '@/lib/localAdmin/validateMigration';
import {
  closeAdmin,
  getAdminMeta,
  getFileHandle,
  hasOpenAdmin,
  isLocalAdminEnabled,
  openNewAdmin,
  openParsedAdmin,
  parseAdminText,
  pickAndOpenAdminFile,
  saveAdminFile,
  subscribeAdmin,
} from '@/lib/localAdmin/session';

const DELETED_KEY = 'fb_historical_admin_deleted';

const SEEN_KEY = 'fb_used_local_admin';

function markSeen() {
  try {
    localStorage.setItem(SEEN_KEY, '1');
  } catch {
    /* preference only */
  }
}

async function embedLogo(profile) {
  if (!profile?.logo_url || String(profile.logo_url).startsWith('data:')) return profile;
  const signed = await resolveLogoForDisplay(supabase, profile.logo_url);
  if (!signed) throw new Error('Het logo kon niet in het bestand worden gezet.');
  if (String(signed).startsWith('data:')) return { ...profile, logo_url: signed };
  const response = await fetch(signed);
  if (!response.ok) throw new Error('Het logo kon niet in het bestand worden gezet.');
  const blob = await response.blob();
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Het logo kon niet in het bestand worden gezet.'));
    reader.readAsDataURL(blob);
  });
  return { ...profile, logo_url: dataUrl };
}

function nlCount(count, one, many) {
  return `${count} ${count === 1 ? one : many}`;
}

function formatWhen(iso) {
  if (!iso) return 'nog niet opgeslagen';
  try {
    return new Date(iso).toLocaleString('nl-NL', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return 'onbekend';
  }
}

export function LocalAdminGate({ children }) {
  const [meta, setMeta] = useState(getAdminMeta);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [cloud, setCloud] = useState(null);
  const [readyToDelete, setReadyToDelete] = useState(false);
  const [checkedFile, setCheckedFile] = useState(false);
  const [deletedNotice, setDeletedNotice] = useState(false);
  const { user, session } = useAuth();

  useEffect(() => {
    if (!user?.id || !isLocalAdminEnabled()) return undefined;
    let cancelled = false;
    const tables = ['invoices', 'clients', 'quotes', 'time_entries', 'expenses', 'incomes'];
    (async () => {
      try {
        const [profileRes, ...counts] = await Promise.all([
          supabase.from('profiles').select('company_name').eq('id', user.id).maybeSingle(),
          ...tables.map((table) =>
            supabase.from(table).select('id', { count: 'exact', head: true }).eq('user_id', user.id)
          ),
        ]);
        if (cancelled) return;
        const [invoices, clients, quotes, hours, expenses, incomes] = counts.map((res) =>
          res.error ? 0 : res.count || 0
        );
        const total = invoices + clients + quotes + hours + expenses + incomes;
        setCloud(
          total > 0
            ? {
                companyName: profileRes.data?.company_name || '',
                invoices,
                clients,
                quotes,
              }
            : null
        );
      } catch {
        if (!cancelled) setCloud(null);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user?.id]);

  const openPickedFile = async () => {
    setError('');
    setBusy(true);
    try {
      await pickAndOpenAdminFile();
      markSeen();
    } catch (err) {
      if (err?.name !== 'AbortError') setError(err.message || 'Openen mislukt.');
    } finally {
      setBusy(false);
    }
  };

  const openDroppedFile = async (file) => {
    if (!file) return;
    setError('');
    setBusy(true);
    try {
      const text = await file.text();
      openParsedAdmin(parseAdminText(text, file.name), file.name, null);
      markSeen();
    } catch (err) {
      setError(err.message || 'Openen mislukt.');
    } finally {
      setBusy(false);
    }
  };

  const bringCloudAdmin = async () => {
    if (!user) return;
    setBusy(true);
    setError('');
    setCheckedFile(false);
    try {
      const payload = await buildAccountExportPayload(supabase, user);
      if (payload.profile) payload.profile = await embedLogo(payload.profile);
      const name = `${(cloud?.companyName || payload.profile?.company_name || 'Mijn-administratie').replace(/[^\w\s.-]+/g, '').trim() || 'Mijn-administratie'}.factuurbaas`;
      const doc = parseAdminText(JSON.stringify(payload), name);
      const problems = validateMigrationFile(payload, doc);
      if (problems.length) throw new Error(problems[0]);
      openParsedAdmin(doc, name, null, { dirty: true });
      markSeen();
      const saved = await saveAdminFile();
      if (!saved || saved.mode === 'cancelled') {
        closeAdmin();
        setError('Het bestand is niet opgeslagen. De online administratie blijft staan.');
        return;
      }
      let savedDoc = doc;
      const handle = getFileHandle();
      if (handle?.getFile) {
        const file = await handle.getFile();
        savedDoc = parseAdminText(await file.text(), file.name);
      }
      const savedProblems = validateMigrationFile(payload, savedDoc);
      if (savedProblems.length) throw new Error(savedProblems[0]);
      setReadyToDelete(true);
    } catch (err) {
      if (err?.name !== 'AbortError') setError(err.message || 'Meenemen mislukt.');
    } finally {
      setBusy(false);
    }
  };

  const deleteOnlineAdministration = async () => {
    if (!checkedFile) return;
    setBusy(true);
    setError('');
    try {
      const token = session?.access_token;
      const res = await fetch('/api/account/delete-historical-administration', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ confirmed: true }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || 'Verwijderen is niet gelukt.');
      setCloud(null);
      setReadyToDelete(false);
      setDeletedNotice(true);
      try {
        sessionStorage.setItem(DELETED_KEY, '1');
      } catch {
        /* notice only */
      }
    } catch (err) {
      setError(err.message || 'Verwijderen is niet gelukt.');
    } finally {
      setBusy(false);
    }
  };

  const startNew = () => {
    openNewAdmin();
    markSeen();
  };

  useEffect(() => subscribeAdmin(setMeta), []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(DELETED_KEY) === '1') setDeletedNotice(true);
    } catch {
      /* notice only */
    }
  }, []);

  useEffect(() => {
    const onLeave = (event) => {
      if (!meta.dirty) return;
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', onLeave);
    return () => window.removeEventListener('beforeunload', onLeave);
  }, [meta.dirty]);

  if (!isLocalAdminEnabled()) return children;

  if (readyToDelete) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="font-heading text-lg font-semibold text-deep-blue">Je administratiebestand is klaar!</p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
            Controleer of je bestand goed is opgeslagen. Je kunt daarna je eerder online opgeslagen administratie
            definitief verwijderen.
          </p>
          <label className="mt-5 flex items-start gap-3 text-sm text-slate-700">
            <input
              type="checkbox"
              className="mt-1"
              checked={checkedFile}
              onChange={(event) => setCheckedFile(event.target.checked)}
            />
            <span>Ik heb mijn administratiebestand opgeslagen en gecontroleerd.</span>
          </label>
          <Button className="mt-4" disabled={busy || !checkedFile} onClick={deleteOnlineAdministration}>
            {busy ? 'Bezig…' : 'Mijn online administratie verwijderen'}
          </Button>
          <p className="mt-2 text-xs text-slate-500">Je account en Baas-status blijven behouden.</p>
          <button
            type="button"
            className="mt-4 text-sm text-slate-500 underline"
            disabled={busy}
            onClick={() => setReadyToDelete(false)}
          >
            Nu niet verwijderen
          </button>
          {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
        </div>
      </div>
    );
  }

  if (!hasOpenAdmin()) {
    const openCard = (
      <button
        key="open"
        type="button"
        disabled={busy}
        onClick={openPickedFile}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          openDroppedFile(event.dataTransfer.files?.[0]);
        }}
        className={`flex h-full flex-col items-start rounded-2xl border bg-white p-6 text-left transition ${
          dragging ? 'border-deep-blue bg-slate-50' : 'border-slate-200 hover:border-deep-blue/30'
        }`}
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-deep-blue text-white">
          <FolderOpen className="h-5 w-5" />
        </span>
        <span className="mt-4 font-heading text-xl font-semibold text-deep-blue">Administratie openen</span>
        <span className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">
          Ga verder met je bestaande FactuurBaas-bestand.
        </span>
        <span className="mt-5 inline-flex items-center text-sm font-medium text-deep-blue">
          Bestand openen <ArrowRight className="ml-1.5 h-4 w-4" />
        </span>
        <span className="mt-2 text-xs text-slate-400">Of sleep je bestand hierheen</span>
      </button>
    );

    const newCard = (
      <button
        key="new"
        type="button"
        disabled={busy}
        onClick={startNew}
        className="flex h-full flex-col items-start rounded-2xl border border-slate-200 bg-white p-6 text-left transition hover:border-deep-blue/30"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff1ea] text-warm-orange">
          <FilePlus2 className="h-5 w-5" />
        </span>
        <span className="mt-4 font-heading text-xl font-semibold text-deep-blue">Nieuwe administratie</span>
        <span className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">
          Begin met een nieuw, leeg administratiebestand.
        </span>
        <span className="mt-5 inline-flex items-center text-sm font-medium text-deep-blue">
          Aan de slag <ArrowRight className="ml-1.5 h-4 w-4" />
        </span>
        <span className="mt-2 text-xs text-slate-400">Direct gratis beginnen</span>
      </button>
    );

    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
          Gratis · Zonder account · In eigen beheer
        </p>
        <h1 className="mt-2 font-heading text-3xl font-semibold text-deep-blue sm:text-4xl">Jouw administratie</h1>
        <p className="mt-3 max-w-xl text-base text-slate-600">
          Open je administratie of begin een nieuwe. Geen registratie nodig.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">{[openCard, newCard]}</div>

        {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}

        <div className="mt-8 text-sm leading-relaxed text-slate-600">
          <p className="font-medium text-deep-blue">Onze software. Jouw administratie.</p>
          <p className="mt-1 max-w-xl">
            Je administratie blijft in jouw eigen bestand. Wij slaan je nieuwe facturen en klantgegevens niet centraal op.
          </p>
          <a href="/administratiebestand" className="mt-2 inline-block font-medium text-deep-blue underline decoration-deep-blue/30 underline-offset-4">
            Hoe werkt mijn administratiebestand?
          </a>
        </div>

        {cloud ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
            <p className="font-heading text-lg font-semibold text-deep-blue">Neem je administratie mee</p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
              Deze facturen en klanten staan nog tijdelijk online. Zet ze over naar je eigen FactuurBaas-bestand.
            </p>
            <p className="mt-4 text-sm font-medium text-deep-blue">
              {cloud.companyName || 'Jouw bestaande administratie'}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              {nlCount(cloud.invoices, 'factuur', 'facturen')} · {nlCount(cloud.clients, 'klant', 'klanten')} ·{' '}
              {nlCount(cloud.quotes, 'offerte', 'offertes')}
            </p>
            <Button className="mt-4" disabled={busy} onClick={bringCloudAdmin}>
              {busy ? 'Bezig…' : 'Mijn administratie meenemen'}
            </Button>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600">
              Beschikbaar tot en met 28 februari 2027. Daarna verwijderen we deze online kopie.
            </p>
          </div>
        ) : !user ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
            <p className="font-heading text-lg font-semibold text-deep-blue">Heb je nog een oud FactuurBaas-account?</p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
              Neem je eerder online opgeslagen administratie mee vóór 1 maart 2027.
            </p>
            <a href="/login?next=/dashboard" className="mt-4 inline-flex items-center text-sm font-medium text-deep-blue">
              Inloggen en administratie meenemen <ArrowRight className="ml-1.5 h-4 w-4" />
            </a>
          </div>
        ) : null}

        <p className="mt-6 text-sm text-slate-500">
          Liever automatisch online opslaan?{' '}
          <a
            className="font-medium text-deep-blue underline decoration-deep-blue/30 underline-offset-4"
            href={JORTT_URL}
            target="_blank"
            rel="noopener noreferrer sponsored"
            onClick={() =>
              trackConsentEvent('affiliate_outbound_click', {
                partner: 'jortt',
                placement: 'local_admin_gate',
              })
            }
          >
            Ontdek Jortt
          </a>
          <span className="mt-1 block text-xs text-slate-400">
            FactuurBaas kan een vergoeding ontvangen via deze samenwerking.
          </span>
        </p>
      </div>
    );
  }

  return (
    <div>
      {deletedNotice ? (
        <p className="border-b border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
          Je eerder online opgeslagen administratie is verwijderd. Vanaf nu beheer je jouw administratie volledig in
          eigen beheer.
        </p>
      ) : null}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2 text-sm">
        <div className="min-w-0">
          <p className="truncate font-medium text-deep-blue">{meta.fileName}</p>
          <p className="text-xs text-slate-500">
            {meta.dirty ? 'Niet opgeslagen' : 'Opgeslagen'} · laatste opslag {formatWhen(meta.lastSavedAt)}
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            size="sm"
            onClick={async () => {
              setBusy(true);
              try {
                await saveAdminFile();
              } catch (err) {
                if (err?.name !== 'AbortError') setError(err.message || 'Opslaan mislukt.');
              } finally {
                setBusy(false);
              }
            }}
            disabled={busy}
          >
            Bestand opslaan
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              if (meta.dirty && !window.confirm('Er zijn niet-opgeslagen wijzigingen. Bestand sluiten?')) {
                return;
              }
              closeAdmin();
            }}
          >
            Sluiten
          </Button>
        </div>
      </div>
      {error ? <p className="bg-red-50 px-4 py-2 text-sm text-red-700">{error}</p> : null}
      {children}
    </div>
  );
}
