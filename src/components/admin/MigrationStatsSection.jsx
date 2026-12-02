'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { FolderInput, Loader2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

const number = new Intl.NumberFormat('nl-NL');

function formatCount(value) {
  return value == null ? '—' : number.format(value);
}

export default function MigrationStatsSection() {
  const { toast } = useToast();
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStats = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/migration-stats', { credentials: 'include' });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || `HTTP ${res.status}`);
      setStats(body);
    } catch (err) {
      setError(err.message || 'Kon migratiestatistieken niet laden.');
      toast({
        title: 'Administratiemigratie',
        description: err.message,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const rows = [
    ['Accounts met online administratie', formatCount(stats?.accountsWithOnlineAdmin)],
    ['Online administratie verwijderd', formatCount(stats?.accountsDeleted)],
    ['Resterende facturen in database', formatCount(stats?.remainingInvoices)],
    ['Migratievoortgang', stats?.progressPct == null ? '—' : `${stats.progressPct}%`],
  ];

  return (
    <Card className="mb-8 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center font-heading text-2xl text-sky-700">
          <FolderInput size={28} className="mr-3 text-sky-600" />
          Administratiemigratie
        </CardTitle>
        <CardDescription>
          Eerder online opgeslagen administratie tot en met 28 februari 2027. Totalen, geen klantgegevens.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {error && !stats ? (
          <p className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">{error}</p>
        ) : (
          <div className="overflow-hidden rounded-lg border border-slate-200">
            <table className="w-full text-left text-sm">
              <tbody>
                {rows.map(([label, value]) => (
                  <tr key={label} className="border-b border-slate-100 last:border-0">
                    <th className="px-4 py-3 font-medium text-slate-600">{label}</th>
                    <td className="px-4 py-3 text-right font-heading text-lg text-deep-blue">
                      {isLoading ? <Loader2 className="ml-auto h-5 w-5 animate-spin text-sky-600" /> : value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <p className="text-xs text-slate-400">
          Bron: admin_migration_stats in Supabase. Voortgang is verwijderde accounts gedeeld door accounts die nog
          online staan plus accounts die al verwijderd zijn.
        </p>
      </CardFooter>
    </Card>
  );
}
