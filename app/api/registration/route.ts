import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAge, MAJORITY_AGE } from '@/lib/age';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, profile, organization, sessions, consentRgpd, consentEmail, birthDate } = body ?? {};

    if (!firstName || !lastName || !email || !profile || !birthDate) {
      return NextResponse.json({ error: 'Champs obligatoires manquants.' }, { status: 400 });
    }
    // Contrôle de la majorité côté serveur ; la date de naissance n'est jamais enregistrée (minimisation RGPD).
    const age = getAge(String(birthDate));
    if (age === null) {
      return NextResponse.json({ error: 'Date de naissance invalide.' }, { status: 400 });
    }
    if (age < MAJORITY_AGE) {
      return NextResponse.json(
        { code: 'MINOR', error: "Les personnes mineures ne peuvent pas s'inscrire seules." },
        { status: 403 }
      );
    }
    if (!consentRgpd) {
      return NextResponse.json({ error: 'Le consentement RGPD est obligatoire.' }, { status: 400 });
    }

    const registration = await prisma.registration.create({
      data: {
        firstName,
        lastName,
        email,
        profile,
        organization: organization || null,
        sessions: sessions ?? [],
        consentRgpd: !!consentRgpd,
        consentEmail: !!consentEmail,
      },
    });

    return NextResponse.json({ id: registration.id }, { status: 201 });
  } catch (err: any) {
    console.error('Registration error:', err);
    return NextResponse.json({ error: 'Erreur interne.' }, { status: 500 });
  }
}
