import Link from 'next/link';
import { Heart } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card" role="contentinfo">
      <div className="mx-auto max-w-[1200px] px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2027 Fondation AlphaOmega — Grand Forum de l'Éducation
          </p>
          <nav className="flex items-center gap-4 text-sm" aria-label="Liens du pied de page">
            <Link href="/fondation" className="text-muted-foreground hover:text-foreground transition-colors">La Fondation</Link>
            <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
            <Link href="/mentions-legales" className="text-muted-foreground hover:text-foreground transition-colors">Mentions légales</Link>
          </nav>
        </div>
        <p className="mt-4 text-xs text-muted-foreground text-center flex items-center justify-center gap-1">
          Fait avec <Heart className="h-3 w-3 text-destructive" aria-hidden="true" /> pour la réussite éducative
        </p>
      </div>
    </footer>
  );
}
