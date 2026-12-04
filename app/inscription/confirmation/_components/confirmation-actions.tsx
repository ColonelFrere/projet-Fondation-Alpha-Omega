'use client';

import { Button } from '@/components/ui/button';
import { CalendarPlus, Share2 } from 'lucide-react';
import { toast } from 'sonner';

export function ConfirmationActions() {
  const handleCalendar = async () => {
    try {
      const res = await fetch('/api/ics');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'grand-forum-education-2027.ics';
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      toast.error('Impossible de télécharger le fichier calendrier.');
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Grand Forum de l\'Éducation 2027',
      text: 'Je serai au Grand Forum de l\'Éducation le 13 octobre 2027 à la Maison de la Radio ! Inscris-toi gratuitement.',
      url: typeof window !== 'undefined' ? window.location.origin : '',
    };
    if (typeof navigator !== 'undefined' && navigator?.share) {
      try {
        await navigator.share(shareData);
      } catch { /* cancelled */ }
    } else {
      try {
        await navigator?.clipboard?.writeText?.(`${shareData.text} ${shareData.url}`);
        toast.success('Lien copié dans le presse-papier !');
      } catch {
        toast.error('Impossible de partager.');
      }
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      <Button onClick={handleCalendar} variant="outline" className="gap-2">
        <CalendarPlus className="h-4 w-4" aria-hidden="true" />
        Ajouter à mon calendrier
      </Button>
      <Button onClick={handleShare} variant="outline" className="gap-2">
        <Share2 className="h-4 w-4" aria-hidden="true" />
        Partager
      </Button>
    </div>
  );
}
