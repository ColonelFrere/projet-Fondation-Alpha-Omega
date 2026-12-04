'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, GraduationCap } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/', label: 'Accueil' },
  { href: '/programme', label: 'Programme' },
  { href: '/intervenants', label: 'Intervenants' },
  { href: '/infos-pratiques', label: 'Infos pratiques' },
  { href: '/edition-2026', label: 'Édition 2026' },
  { href: '/fondation', label: 'La Fondation' },
  { href: '/faq', label: 'FAQ' },
];

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Fermer le menu mobile au changement de page et avec la touche Échap.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 w-full bg-background border-b border-border">
      {/* Ligne 1 : logo, inscription, thème */}
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-4">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-md text-primary font-display text-xl font-bold tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <GraduationCap className="h-7 w-7" aria-hidden="true" />
          <span className="hidden sm:inline">Grand Forum de l'Éducation</span>
          <span className="sm:hidden">Forum Éducation</span>
          <span className="sr-only"> — Accueil</span>
        </Link>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/inscription">S'inscrire gratuitement</Link>
          </Button>
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {/* Ligne 2 : barre de navigation (tablette et ordinateur) */}
      <nav aria-label="Navigation principale" className="hidden md:block border-t border-border">
        <ul className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-1 px-4">
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'inline-flex min-h-11 items-center border-b-4 px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset',
                    active
                      ? 'border-primary font-bold text-primary'
                      : 'border-transparent text-foreground hover:border-primary hover:text-primary'
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Menu mobile */}
      {open && (
        <nav id="mobile-nav" aria-label="Navigation principale" className="md:hidden border-t border-border bg-background px-4 pb-4">
          <ul>
            {NAV_ITEMS.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex min-h-11 items-center border-b border-border text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      active ? 'font-bold text-primary underline underline-offset-4' : 'text-foreground'
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Button asChild className="mt-4 w-full">
            <Link href="/inscription">S'inscrire gratuitement</Link>
          </Button>
        </nav>
      )}
    </header>
  );
}
