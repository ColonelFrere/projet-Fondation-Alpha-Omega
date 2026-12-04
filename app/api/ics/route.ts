import { NextResponse } from 'next/server';
import { generateICS } from '@/lib/ics';
import { EVENT_DATE, EVENT_VENUE, EVENT_ADDRESS } from '@/lib/data';

export async function GET() {
  const ics = generateICS({
    title: 'Grand Forum de l\'Éducation 2027',
    description: '2e édition du Grand Forum de l\'Éducation — Débats citoyens gratuits sur l\'avenir de l\'école.\nMaison de la Radio, Paris.',
    location: `${EVENT_VENUE}, ${EVENT_ADDRESS}`,
    startDate: new Date(EVENT_DATE),
    endDate: new Date('2027-10-13T17:30:00+02:00'),
  });

  return new NextResponse(ics, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'attachment; filename=grand-forum-education-2027.ics',
    },
  });
}
