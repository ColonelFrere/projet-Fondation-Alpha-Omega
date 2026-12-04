import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { Container } from '@/components/layouts/container';
import { Section } from '@/components/layouts/section';
import { AdminDashboard } from './_components/admin-dashboard';

export const metadata = { title: 'Administration' };

export default async function AdminPage() {
  const session = await auth();
  if (!session?.user) {
    redirect('/admin/login');
  }

  return (
    <Section>
      <Container size="lg">
        <AdminDashboard />
      </Container>
    </Section>
  );
}
