import { auth } from '@/lib/auth';
import { env } from '@/lib/env';

/** Verify the current session belongs to the admin. Throws if not. */
export async function requireAdmin(): Promise<string> {
  const session = await auth();

  if (
    !session?.user?.email ||
    session.user.email.toLowerCase() !== env.ADMIN_EMAIL.toLowerCase()
  ) {
    throw new Error('Unauthorized');
  }

  return session.user.id;
}
