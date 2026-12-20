'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import AnnouncementBanner from '@/components/landing/AnnouncementBanner';
import { NAV_MENUS, SITE_TAGLINE, isNavMenuActive } from '@/lib/siteNav';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Crown,
  FilePlus2,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  UserCircle,
  Users,
  Wrench,
  X,
} from 'lucide-react';

function NavDropdown({ menu, open, onOpen, onClose, align = 'left' }) {
  const pathname = usePathname();
  const active = isNavMenuActive(menu, pathname);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) onClose();
    };
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <div
      className="relative"
      ref={menuRef}
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <div className="inline-flex items-center">
        <Link
          href={menu.href}
          className={`text-[15px] transition-colors hover:text-ink ${
            active || open ? 'font-medium text-ink' : 'text-ink-500'
          }`}
        >
          {menu.label}
        </Link>
        <button
          type="button"
          className="inline-flex items-center px-1 text-ink-500 transition-colors hover:text-ink"
          aria-expanded={open}
          aria-haspopup="menu"
          aria-label={`${menu.label} menu`}
          onClick={() => (open ? onClose() : onOpen())}
        >
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            aria-hidden
          />
        </button>
      </div>
      {open && (
        <div className={`absolute top-full z-50 pt-2 ${align === 'right' ? 'right-0' : 'left-0'}`}>
          <div
            role="menu"
            className={`overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_16px_40px_-20px_rgba(10,42,77,0.35)] ${
              menu.cta ? 'grid w-[34rem] grid-cols-[1.15fr_0.85fr]' : 'w-[18.5rem] py-1.5'
            }`}
          >
            <div className={menu.cta ? 'py-2' : ''}>
              {menu.items.map((item) => (
                <Link
                  key={item.href + item.name}
                  href={item.href}
                  role="menuitem"
                  className="block px-4 py-2.5 text-[14px] text-ink-700 transition-colors hover:bg-paper-100 hover:text-ink"
                  onClick={onClose}
                >
                  {item.name}
                </Link>
              ))}
            </div>
            {menu.cta && (
              <div className="flex flex-col justify-between border-l border-ink/10 bg-paper-50 p-5">
                <div>
                  <p className="font-display text-[1.25rem] font-normal leading-tight tracking-[-0.02em] text-ink">
                    {menu.cta.title}
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-500">{menu.cta.body}</p>
                </div>
                <Link
                  href={menu.cta.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-ink/20 underline-offset-[5px] hover:decoration-ember"
                  onClick={onClose}
                >
                  {menu.cta.label}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function HeaderClient() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [createMenuOpen, setCreateMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileSection, setMobileSection] = useState(null);
  const headerRef = useRef(null);
  const createMenuRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, signOut } = useAuth();
  const isLoggedIn = Boolean(user);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setOpenMenu(null);
    setMobileSection(null);
  }, [pathname]);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const syncHeight = () => {
      document.documentElement.style.setProperty('--header-height', `${el.offsetHeight}px`);
    };

    syncHeight();
    const ro = new ResizeObserver(syncHeight);
    ro.observe(el);
    return () => {
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const handleSignOut = async () => {
    await signOut();
    setIsOpen(false);
    router.push('/');
  };

  const homeHref = isLoggedIn ? '/dashboard' : '/';
  const createLabel = isLoggedIn ? 'Maak factuur' : 'Maak gratis factuur';
  const showCreateCta = pathname !== '/create-invoice';

  useEffect(() => {
    if (!createMenuOpen) return;
    const onDoc = (e) => {
      if (createMenuRef.current && !createMenuRef.current.contains(e.target)) {
        setCreateMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [createMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
        isLoggedIn
          ? `border-slate-200/80 bg-white/95 backdrop-blur-md ${isScrolled ? 'shadow-sm' : ''}`
          : `bg-white/85 backdrop-blur-md ${
              isScrolled
                ? 'border-ink/10 shadow-[0_8px_24px_-16px_rgba(10,42,77,0.25)]'
                : 'border-ink/[0.06]'
            }`
      }`}
    >
      <div ref={headerRef}>
      <AnnouncementBanner />

      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:h-18 sm:px-6 lg:h-20">
        <Link href={homeHref} className="flex min-w-0 items-center gap-2.5">
          <img src="/crown-favicon.svg" alt="" className="h-7 w-7 shrink-0 sm:h-8 sm:w-8" />
          <span className="min-w-0 leading-none">
            <span className="block font-heading text-lg font-semibold tracking-[-0.03em] text-deep-blue sm:text-xl">
              FactuurBaas
            </span>
            <span className="mt-0.5 hidden text-[11px] font-medium text-slate-500 sm:block sm:text-xs">
              {SITE_TAGLINE}
            </span>
          </span>
        </Link>

        {!loading && !isLoggedIn && (
          <nav className="hidden items-center gap-5 xl:gap-6 lg:flex">
            {NAV_MENUS.map((menu, index) => (
              <NavDropdown
                key={menu.id}
                menu={menu}
                open={openMenu === menu.id}
                onOpen={() => setOpenMenu(menu.id)}
                onClose={() => setOpenMenu((current) => (current === menu.id ? null : current))}
                align={index >= NAV_MENUS.length - 2 ? 'right' : 'left'}
              />
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2 sm:gap-3">
          {!loading && isLoggedIn && (
            <div className="hidden items-center gap-1 md:flex">
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-600 hover:text-deep-blue"
                onClick={handleSignOut}
              >
                <LogOut className="mr-1.5 h-4 w-4" />
                Uitloggen
              </Button>
            </div>
          )}

          {!loading && !isLoggedIn && (
            <Link
              href="/dashboard"
              className="hidden rounded-full px-3 py-2 text-[15px] text-ink-500 transition-colors hover:text-ink lg:inline-flex"
            >
              Mijn administratie
            </Link>
          )}

          {showCreateCta && (
            <div className="relative hidden md:block" ref={createMenuRef}>
              {isLoggedIn ? (
                <div className="flex overflow-hidden rounded-xl shadow-sm">
                  <Button
                    asChild
                    className="rounded-none rounded-l-xl bg-deep-blue px-4 font-semibold hover:bg-deep-blue/90"
                  >
                    <Link href="/create-invoice">
                      <FilePlus2 className="mr-2 h-4 w-4" />
                      {createLabel}
                    </Link>
                  </Button>
                  <Button
                    type="button"
                    className="rounded-none rounded-r-xl border-l border-white/20 bg-deep-blue px-2.5 hover:bg-deep-blue/90"
                    aria-label="Meer aanmaken"
                    aria-expanded={createMenuOpen}
                    onClick={() => setCreateMenuOpen((v) => !v)}
                  >
                    <span className="text-xs leading-none">▾</span>
                  </Button>
                  {createMenuOpen && (
                    <div className="absolute right-0 top-full z-50 mt-1.5 min-w-[11rem] overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg">
                      <Link
                        href="/create-invoice"
                        className="flex items-center gap-2 px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
                        onClick={() => setCreateMenuOpen(false)}
                      >
                        <FilePlus2 className="h-4 w-4 text-deep-blue" />
                        Factuur
                      </Link>
                      <Link
                        href="/tools/offerte-maker/maken"
                        className="flex items-center gap-2 px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
                        onClick={() => setCreateMenuOpen(false)}
                      >
                        <FileText className="h-4 w-4 text-deep-blue" />
                        Offerte
                      </Link>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/create-invoice"
                  className="group inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-white transition-colors hover:bg-ink-950"
                >
                  {createLabel}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              )}
            </div>
          )}

          <div className={isLoggedIn ? 'md:hidden' : 'lg:hidden'}>
            <Button onClick={() => setIsOpen(!isOpen)} variant="ghost" size="icon" aria-label="Menu">
              {isOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`max-h-[calc(100dvh-var(--header-height,4rem))] overflow-y-auto overscroll-contain border-t border-slate-200 bg-white ${
              isLoggedIn ? 'md:hidden' : 'lg:hidden'
            }`}
          >
            <nav className="flex flex-col items-stretch gap-1 px-4 py-4 pb-8">
              {isLoggedIn ? (
                <>
                  <Link
                    href="/dashboard"
                    className="rounded-lg px-3 py-3 text-base font-medium text-deep-blue hover:bg-slate-50"
                  >
                    <span className="inline-flex items-center gap-2">
                      <LayoutDashboard className="h-4 w-4" /> Overzicht
                    </span>
                  </Link>
                  <Link
                    href="/create-invoice"
                    className="rounded-lg px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FilePlus2 className="h-4 w-4" /> Maak factuur
                    </span>
                  </Link>
                  <Link
                    href="/tools/offerte-maker/maken"
                    className="rounded-lg px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FileText className="h-4 w-4" /> Maak offerte
                    </span>
                  </Link>
                  <Link
                    href="/facturen"
                    className="rounded-lg px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FileText className="h-4 w-4" /> Facturen
                    </span>
                  </Link>
                  <Link
                    href="/offertes"
                    className="rounded-lg px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FileText className="h-4 w-4" /> Offertes
                    </span>
                  </Link>
                  <Link
                    href="/uren"
                    className="rounded-lg px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Clock className="h-4 w-4" /> Uren
                    </span>
                  </Link>
                  <Link
                    href="/rekenen"
                    className="rounded-lg px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Wrench className="h-4 w-4" /> Tools
                    </span>
                  </Link>
                  <Link
                    href="/klanten"
                    className="rounded-lg px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Users className="h-4 w-4" /> Klanten
                    </span>
                  </Link>
                  <Link
                    href="/baas-status"
                    className="rounded-lg px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Crown className="h-4 w-4" /> Baas status
                    </span>
                  </Link>
                  <Link
                    href="/profile"
                    className="rounded-lg px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <span className="inline-flex items-center gap-2">
                      <UserCircle className="h-4 w-4" /> Profiel
                    </span>
                  </Link>
                  <button
                    type="button"
                    className="rounded-lg px-3 py-3 text-left text-base font-medium text-slate-700 hover:bg-slate-50"
                    onClick={handleSignOut}
                  >
                    <span className="inline-flex items-center gap-2">
                      <LogOut className="h-4 w-4" /> Uitloggen
                    </span>
                  </button>
                </>
              ) : (
                <>
                  {NAV_MENUS.map((menu) => {
                    const expanded = mobileSection === menu.id;
                    return (
                      <div key={menu.id} className="border-b border-ink/5 last:border-b-0">
                        <button
                          type="button"
                          className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-base font-medium text-slate-700 hover:bg-slate-50"
                          aria-expanded={expanded}
                          onClick={() => setMobileSection((current) => (current === menu.id ? null : menu.id))}
                        >
                          {menu.label}
                          <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                        </button>
                        {expanded && (
                          <div className="pb-2">
                            {menu.items.map((item) => (
                              <Link
                                key={item.href + item.name}
                                href={item.href}
                                className="block rounded-lg px-3 py-2.5 text-[15px] text-slate-600 hover:bg-slate-50"
                              >
                                {item.name}
                              </Link>
                            ))}
                            {menu.cta && (
                              <Link
                                href={menu.cta.href}
                                className="mx-3 mt-2 mb-1 block rounded-xl border border-ink/10 bg-paper-50 px-4 py-3"
                              >
                                <span className="block text-sm font-medium text-ink">{menu.cta.title}</span>
                                <span className="mt-1 block text-sm leading-snug text-ink-500">{menu.cta.body}</span>
                                <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-ink">
                                  {menu.cta.label}
                                  <ArrowRight className="h-3.5 w-3.5" />
                                </span>
                              </Link>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                  <Link
                    href="/dashboard"
                    className="rounded-lg px-3 py-3 text-base font-medium text-deep-blue hover:bg-slate-50"
                  >
                    Mijn administratie
                  </Link>
                  {showCreateCta && (
                    <Button asChild className="mt-3">
                      <Link href="/create-invoice">
                        Maak gratis factuur <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  )}
                </>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
