'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MORTGAGE_STATUSES, labelForDuration, labelForPurpose } from '@/lib/mortgageLead';

const FILTERS = [
  { id: 'all', label: 'Alle leads' },
  { id: 'accounting', label: 'Boekhouding / WRKD' },
  { id: 'mortgage', label: 'Hypotheek / Haruna' },
];

export default function LeadAdminSection() {
  const [filter, setFilter] = useState('all');
  const [leads, setLeads] = useState([]);
  const [forwardingEnabled, setForwardingEnabled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/leads?type=${filter}`, { credentials: 'include' });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || `HTTP ${res.status}`);
      setLeads(body.leads || []);
      setForwardingEnabled(Boolean(body.forwardingEnabled));
    } catch (err) {
      setError(err.message || 'Kon leads niet laden.');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    load();
  }, [load]);

  async function updateLead(id, payload) {
    setBusyId(id);
    try {
      const res = await fetch('/api/admin/leads', {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...payload }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || `HTTP ${res.status}`);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Leads</CardTitle>
        <CardDescription>
          Boekhouderaanvragen en hypotheekaanvragen. Doorsturen naar Haruna staat{' '}
          {forwardingEnabled ? 'aan' : 'uit'}.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex flex-wrap gap-2">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`rounded-full border px-3 py-1 text-sm ${
                filter === item.id ? 'border-ink bg-ink text-white' : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        {loading && (
          <p className="flex items-center gap-2 text-sm text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin" /> Laden…
          </p>
        )}
        {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
        {!loading && !leads.length && <p className="text-sm text-slate-500">Nog geen leads.</p>}
        {!!leads.length && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[960px] text-left text-sm">
              <thead>
                <tr className="border-b text-slate-500">
                  <th className="py-2 pr-3 font-medium">Lead ID</th>
                  <th className="py-2 pr-3 font-medium">Type</th>
                  <th className="py-2 pr-3 font-medium">Partner</th>
                  <th className="py-2 pr-3 font-medium">Naam</th>
                  <th className="py-2 pr-3 font-medium">Contact</th>
                  <th className="py-2 pr-3 font-medium">Datum</th>
                  <th className="py-2 pr-3 font-medium">Bron</th>
                  <th className="py-2 pr-3 font-medium">E-mail</th>
                  <th className="py-2 pr-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={`${lead.leadType}-${lead.id}`} className="border-b align-top">
                    <td className="py-2 pr-3 font-mono text-xs">{lead.id}</td>
                    <td className="py-2 pr-3">{lead.leadType}</td>
                    <td className="py-2 pr-3">{lead.partner}</td>
                    <td className="py-2 pr-3">
                      {lead.name}
                      {lead.leadType === 'mortgage' && (
                        <p className="mt-1 text-xs text-slate-500">
                          {labelForPurpose(lead.mortgagePurpose)} · {labelForDuration(lead.entrepreneurDuration)}
                        </p>
                      )}
                    </td>
                    <td className="py-2 pr-3">
                      {lead.email}
                      {lead.phone ? <span className="block text-slate-500">{lead.phone}</span> : null}
                    </td>
                    <td className="py-2 pr-3 whitespace-nowrap">
                      {lead.createdAt ? new Date(lead.createdAt).toLocaleString('nl-NL') : '—'}
                    </td>
                    <td className="py-2 pr-3">{lead.sourcePage || '—'}</td>
                    <td className="py-2 pr-3">{lead.emailStatus}</td>
                    <td className="py-2 pr-3">
                      {lead.leadType === 'mortgage' ? (
                        <div className="flex flex-col gap-2">
                          <select
                            value={lead.status}
                            disabled={busyId === lead.id}
                            onChange={(event) => updateLead(lead.id, { status: event.target.value })}
                            className="rounded border border-slate-200 px-2 py-1"
                          >
                            {MORTGAGE_STATUSES.map((item) => (
                              <option key={item.id} value={item.id}>
                                {item.label}
                              </option>
                            ))}
                          </select>
                          {lead.emailStatus !== 'sent' && (
                            <button
                              type="button"
                              disabled={busyId === lead.id}
                              onClick={() => updateLead(lead.id, { action: 'retry' })}
                              className="text-left text-xs text-slate-600 underline"
                            >
                              Opnieuw versturen
                            </button>
                          )}
                        </div>
                      ) : (
                        lead.status
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
