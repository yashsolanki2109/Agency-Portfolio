import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { ContactSubmission } from '@prisma/client';
import AdminDashboardClient from './AdminDashboardClient';

// Ensure the page is dynamic to fetch fresh data on reload
export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get('admin_session');

  // Verify the admin session cookie is set and holds the correct authenticated status
  if (!session || session.value !== 'authenticated') {
    redirect('/admin/login');
  }

  // Retrieve contact list entries sorted descending by creation date
  let submissions: ContactSubmission[] = [];
  try {
    submissions = await prisma.contactSubmission.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  } catch (err) {
    console.error('Failed to query contact submissions:', err);
  }

  // Format dates securely to bypass server-client hydration mismatches or object passing limits
  const serializedSubmissions = submissions.map((sub) => ({
    id: sub.id,
    name: sub.name,
    email: sub.email,
    whatsapp: sub.whatsapp,
    message: sub.message,
    createdAt: sub.createdAt.toISOString(),
  }));

  return <AdminDashboardClient initialSubmissions={serializedSubmissions} />;
}
