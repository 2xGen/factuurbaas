'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const save = async (event) => {
    event.preventDefault();
    if (password.length < 6) {
      setMessage('Kies een wachtwoord van minimaal 6 tekens.');
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) {
      setMessage(error.message || 'Het nieuwe wachtwoord is niet opgeslagen. Open de link uit de mail opnieuw.');
      return;
    }
    router.replace('/dashboard');
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4">
      <h1 className="font-heading text-3xl font-semibold text-deep-blue">Nieuw wachtwoord</h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        Kies een nieuw wachtwoord voor je bestaande account. Daarna kun je je oude administratie meenemen.
      </p>
      <form onSubmit={save} className="mt-6 space-y-4">
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="new-password"
          placeholder="Minimaal 6 tekens"
          className="h-12 w-full rounded-xl border border-slate-200 px-4"
        />
        <Button type="submit" disabled={busy} className="h-12 w-full">
          {busy ? 'Bezig…' : 'Wachtwoord opslaan'}
        </Button>
        {message ? <p className="text-sm text-red-600">{message}</p> : null}
      </form>
    </div>
  );
}
