import { auth } from '@clerk/nextjs/server';

export async function isAdmin(): Promise<boolean> {
  const adminUserId = process.env.ADMIN_USER_ID?.trim();
  if (!adminUserId) return false;

  const { userId } = await auth();
  return Boolean(userId && userId === adminUserId);
}

export async function requireAdmin(): Promise<string> {
  const adminUserId = process.env.ADMIN_USER_ID?.trim();
  const { userId } = await auth();

  if (!adminUserId || !userId || userId !== adminUserId) {
    throw new Error('Unauthorized');
  }

  return userId;
}
