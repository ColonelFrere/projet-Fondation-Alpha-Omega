import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Non autorisé.' }, { status: 401 });
  }

  const registrations = await prisma.registration.findMany({
    orderBy: { createdAt: 'desc' },
  });

  const headers = ['ID', 'Prénom', 'Nom', 'Email', 'Profil', 'Organisation', 'Sessions', 'Consentement RGPD', 'Consentement Email', 'Date inscription'];
  const rows = registrations.map((r: any) => [
    r.id,
    r.firstName,
    r.lastName,
    r.email,
    r.profile,
    r.organization ?? '',
    (r.sessions ?? []).join('; '),
    r.consentRgpd ? 'Oui' : 'Non',
    r.consentEmail ? 'Oui' : 'Non',
    r.createdAt?.toISOString?.() ?? '',
  ]);

  const escapeCSV = (val: string) => {
    if (val?.includes?.(',') || val?.includes?.('"') || val?.includes?.('\n')) {
      return `"${val.replace(/"/g, '""')}"`;
    }
    return val ?? '';
  };

  const csv = [headers.join(','), ...rows.map((r: string[]) => r.map(escapeCSV).join(','))].join('\n');

  return new NextResponse(`\uFEFF${csv}`, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename=inscriptions-forum-2027-${new Date().toISOString().slice(0, 10)}.csv`,
    },
  });
}
