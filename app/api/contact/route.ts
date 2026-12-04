import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body ?? {};

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Champs obligatoires manquants.' }, { status: 400 });
    }

    await prisma.contactMessage.create({
      data: { name, email, subject: subject || '', message },
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err: any) {
    console.error('Contact error:', err);
    return NextResponse.json({ error: 'Erreur interne.' }, { status: 500 });
  }
}
