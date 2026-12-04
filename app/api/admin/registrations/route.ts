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

  const data = registrations.map((r: any) => ({
    ...r,
    createdAt: r.createdAt?.toISOString?.() ?? '',
    updatedAt: r.updatedAt?.toISOString?.() ?? '',
  }));

  return NextResponse.json(data);
}
