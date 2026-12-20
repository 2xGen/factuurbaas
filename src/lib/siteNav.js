export const SITE_TAGLINE = 'Gratis factureren. Slimmer ondernemen.';

export const NAV_MENUS = [
  {
    id: 'factureren',
    label: 'Factureren',
    href: '/factuur-maken',
    items: [
      { name: 'Factuur maken', href: '/factuur-maken' },
      { name: 'Templates', href: '/template' },
      { name: 'Voorbeelden', href: '/voorbeeld' },
      { name: 'UBL-factuur maken', href: '/ubl-factuur-maken' },
      { name: 'Offerte maken', href: '/tools/offerte-maker' },
      { name: 'Starten met factureren', href: '/blogs?pillar=starten' },
    ],
  },
  {
    id: 'boekhouden',
    label: 'Boekhouden',
    href: '/boekhouden',
    items: [
      { name: 'Boekhouder vinden', href: '/boekhouder-vinden' },
      { name: 'Wat kost een boekhouder?', href: '/boekhouder-kosten' },
      { name: 'Boekhouding uitbesteden', href: '/boekhouding-uitbesteden' },
      { name: 'Overstappen van boekhouder', href: '/boekhouder-overstappen' },
      { name: 'Boekhoudprogramma vergelijken', href: '/boekhoudprogramma-vergelijken' },
      { name: "Boekhouden als zzp'er", href: '/boekhouden' },
    ],
    cta: {
      title: 'Vind jouw boekhouder',
      body: 'Een boekhouder die past bij jouw onderneming.',
      label: 'Bekijk mogelijkheden',
      href: '/boekhouder-vinden',
    },
  },
  {
    id: 'hypotheken',
    label: 'Hypotheken',
    href: '/hypotheek-zzp',
    items: [
      { name: "Hypotheek als zzp'er", href: '/blogs/hypotheek-als-zzper' },
      { name: 'Hypotheek berekenen', href: '/tools/hypotheek-berekenen-zzp' },
      { name: "Hoe werkt een hypotheek als zzp'er?", href: '/blogs/hypotheek-als-zzper-hoe-werkt-het' },
      { name: 'Welk inkomen telt mee?', href: '/blogs/welk-inkomen-telt-voor-hypotheek-als-zzper' },
      { name: 'Winst uit onderneming', href: '/blogs/winst-uit-onderneming-voor-hypotheek' },
      { name: "Hypotheek voor startende zzp'ers", href: '/blogs/hypotheek-voor-startende-zzpers' },
      { name: 'Hypotheek met een eigen bedrijf', href: '/blogs/hypotheek-met-eenmanszaak' },
    ],
    cta: {
      title: 'Hypotheekadvies voor ondernemers',
      body: "Ontdek jouw hypotheekmogelijkheden als zzp'er.",
      label: 'Vraag hypotheekadvies aan',
      href: '/hypotheek-zzp',
    },
  },
  {
    id: 'ondernemen',
    label: 'Ondernemen',
    href: '/blogs',
    items: [
      { name: "AOV voor zzp'ers", href: '/tools/aov-zzp' },
      { name: 'Zakelijke lease vergelijken', href: '/zakelijke-lease-vergelijken' },
      { name: 'Zakelijk internet & telefonie', href: '/zakelijk-internet-telefonie' },
      { name: 'Zakelijke kosten', href: '/blogs/zakelijke-kosten-zzp' },
      { name: 'Uurtarief & inkomen', href: '/blogs?pillar=uurtarief' },
      { name: 'Alle gidsen', href: '/blogs' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    href: '/tools',
    items: [
      { name: 'Btw berekenen', href: '/tools/btw-calculator' },
      { name: 'Uurtarief berekenen', href: '/tools/uurtarief-calculator' },
      { name: 'Hypotheek berekenen', href: '/tools/hypotheek-berekenen-zzp' },
      { name: 'Offertes maken', href: '/tools/offerte-maker' },
      { name: 'Betaaltermijn berekenen', href: '/tools/betaaltermijn-calculator' },
      { name: 'Alle tools', href: '/tools' },
    ],
  },
];

function matchesHref(pathname, href) {
  if (!pathname || !href) return false;
  const path = href.split('?')[0];
  return pathname === path || (path !== '/' && pathname.startsWith(`${path}/`));
}

export function isNavMenuActive(menu, pathname) {
  if (!pathname) return false;
  if (matchesHref(pathname, menu.href)) return true;
  if (menu.items.some((item) => matchesHref(pathname, item.href))) return true;

  if (menu.id === 'factureren') {
    return (
      pathname.startsWith('/factuur-') ||
      pathname.startsWith('/template') ||
      pathname.startsWith('/voorbeeld') ||
      pathname.startsWith('/create-invoice') ||
      pathname.startsWith('/ubl-') ||
      pathname.startsWith('/e-factuur')
    );
  }

  if (menu.id === 'boekhouden') {
    return (
      pathname === '/boekhouden' ||
      pathname.startsWith('/boekhouden/') ||
      pathname.startsWith('/boekhouder-') ||
      pathname.startsWith('/boekhouding-') ||
      pathname.startsWith('/boekhoudprogramma') ||
      pathname.startsWith('/online-boekhouder') ||
      pathname.startsWith('/btw-aangifte-uitbesteden')
    );
  }

  if (menu.id === 'hypotheken') {
    return (
      pathname.startsWith('/hypotheek') ||
      pathname.startsWith('/tools/hypotheek') ||
      pathname.startsWith('/blogs/hypotheek')
    );
  }

  if (menu.id === 'ondernemen') {
    return (
      pathname.startsWith('/blogs') ||
      pathname.startsWith('/gidsen') ||
      pathname.startsWith('/tools/aov') ||
      pathname.startsWith('/zakelijke-lease') ||
      pathname.startsWith('/zakelijk-')
    );
  }

  if (menu.id === 'tools') {
    return (
      (pathname === '/tools' || pathname.startsWith('/tools/')) &&
      !pathname.startsWith('/tools/hypotheek') &&
      !pathname.startsWith('/tools/aov')
    );
  }

  return false;
}
