import { Suspense } from 'react';
import LoginPage from '@/views/LoginPage';
import { Loader2 } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Administratie meenemen | FactuurBaas',
  description: 'Log in om je eerder online opgeslagen administratie mee te nemen naar je eigen FactuurBaas-bestand.',
  robots: { index: false, follow: false },
};

export default function LoginRoute() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-deep-blue" />
        </div>
      }
    >
      <LoginPage />
    </Suspense>
  );
}
