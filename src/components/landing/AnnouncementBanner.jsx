'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { HOME_ANNOUNCEMENT, SHOW_HOME_ANNOUNCEMENT } from '@/lib/homeAnnouncement';

const DISMISS_KEY = 'fb_home_announcement_positioning';

export default function AnnouncementBanner({ onVisibilityChange }) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!SHOW_HOME_ANNOUNCEMENT) return;
    try {
      if (sessionStorage.getItem(DISMISS_KEY) === '1') setDismissed(true);
    } catch {
      // ignore
    }
  }, []);

  const visible = SHOW_HOME_ANNOUNCEMENT && !dismissed;

  useEffect(() => {
    onVisibilityChange?.(visible);
  }, [visible, onVisibilityChange]);

  if (!visible) return null;

  return (
    <div className="border-b border-emerald-100/80 bg-emerald-50/70 text-emerald-900/70">
      <div className="container mx-auto flex items-center gap-2 px-3 py-1 sm:gap-3 sm:px-6 sm:py-1.5">
        <p className="min-w-0 flex-1 text-center text-[11px] leading-snug">
          <Link href={HOME_ANNOUNCEMENT.href} className="hover:text-emerald-950">
            {HOME_ANNOUNCEMENT.text}
          </Link>
        </p>
        <button
          type="button"
          onClick={() => {
            setDismissed(true);
            try {
              sessionStorage.setItem(DISMISS_KEY, '1');
            } catch {
              // ignore
            }
          }}
          className="shrink-0 rounded p-1 text-ink-400 hover:text-ink"
          aria-label="Melding sluiten"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
