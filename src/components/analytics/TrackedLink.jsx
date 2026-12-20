'use client';

import Link from 'next/link';
import { trackConsentEvent } from '@/lib/consentAnalytics';

export default function TrackedLink({
  href,
  event,
  properties,
  external = false,
  onClick,
  children,
  ...props
}) {
  function handleClick(clickEvent) {
    if (event) trackConsentEvent(event, properties);
    onClick?.(clickEvent);
  }

  if (external) {
    return (
      <a href={href} onClick={handleClick} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
