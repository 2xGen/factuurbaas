import React from 'react';
import Link from 'next/link';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { CheckCircle2, LayoutDashboard } from 'lucide-react';
import FeatureUpdatesSignup from '@/components/invoice/FeatureUpdatesSignup';
import UblDownloadAction from '@/components/invoice/UblDownloadAction';
import ShareFactuurBaas from '@/components/shared/ShareFactuurBaas';
import { trackConsentEvent } from '@/lib/consentAnalytics';

function BookkeeperNudge({ onClose }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
      <p className="text-sm font-medium text-slate-900">Hulp nodig met je boekhouding?</p>
      <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
        Vind vrijblijvend een boekhouder die bij je onderneming past.
      </p>
      <Link
        href="/boekhouder-vinden"
        onClick={() => {
          trackConsentEvent('service_selection_click', {
            placement: 'post_invoice',
            service: 'bookkeeper',
            destination: '/boekhouder-vinden',
          });
          onClose();
        }}
        className="mt-2 inline-flex text-sm font-semibold text-deep-blue hover:underline"
      >
        Vind jouw boekhouder
      </Link>
    </div>
  );
}

export default function DownloadSuccessDialog({
  isOpen,
  onClose,
  invoice,
  companyEmail,
  isLoggedIn = false,
  wasSavedToAccount = false,
}) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="flex max-h-[90vh] max-w-md flex-col gap-4 overflow-hidden">
        <DialogHeader className="shrink-0 pr-6">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-8 w-8 flex-shrink-0 text-green-600" />
            <DialogTitle className="text-xl text-deep-blue">Je factuur is aangemaakt!</DialogTitle>
          </div>
        </DialogHeader>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain pr-1">
          <p className="text-sm leading-relaxed text-slate-600">
            {wasSavedToAccount
              ? 'Je factuur is gedownload als PDF en staat in je bestand.'
              : 'Je factuur is gedownload als PDF.'}
            {wasSavedToAccount ? (
              <>
                {' '}
                <Link href="/dashboard" onClick={onClose} className="inline-flex items-center font-semibold text-deep-blue hover:underline">
                  <LayoutDashboard className="mr-1 h-3.5 w-3.5" />
                  Naar je administratie
                </Link>
              </>
            ) : (
              <>
                {' '}
                Klik op <strong>Opslaan in mijn bestand</strong> zodat je hem later terugvindt.
              </>
            )}
          </p>

          <UblDownloadAction invoice={invoice} />

          <BookkeeperNudge onClose={onClose} />

          {!isLoggedIn && <FeatureUpdatesSignup companyEmail={companyEmail} />}

          <ShareFactuurBaas />
        </div>
      </DialogContent>
    </Dialog>
  );
}
