import { AuthLayout } from '@/components/layouts/auth-layout';
import { AdminLoginForm } from './_components/admin-login-form';

export const metadata = { title: 'Administration' };

export default function AdminLoginPage() {
  return (
    <AuthLayout title="Administration" description="Connectez-vous pour accéder au panneau d'administration.">
      <AdminLoginForm />
    </AuthLayout>
  );
}
