'use server';

import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/require-admin';
import { revalidatePath } from 'next/cache';

export async function getMessages() {
  await requireAdmin();
  return prisma.message.findMany({ orderBy: { createdAt: 'desc' } });
}

export async function markMessageRead(id: string) {
  await requireAdmin();
  await prisma.message.update({ where: { id }, data: { read: true } });
  revalidatePath('/admin/messages');
}

export async function deleteMessage(id: string): Promise<{ success: boolean; error?: string }> {
  await requireAdmin();
  try {
    await prisma.message.delete({ where: { id } });
    revalidatePath('/admin/messages');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to delete message' };
  }
}
