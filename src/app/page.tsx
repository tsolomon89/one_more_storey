import { redirect } from 'next/navigation';
import { getCurrentAccount } from '@/server/auth';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const account = await getCurrentAccount();
  if (!account) {
    redirect('/login');
  }
  if (account.role === 'parent') {
    redirect('/parent');
  }
  redirect('/house');
}
