'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/require-admin';
import { timelineSchema, type TimelineFormData } from '@/lib/schemas';

export type ActionResult = { success: true; id: string } | { success: false; error: string };

export async function createTimeline(data: TimelineFormData): Promise<ActionResult> {
  await requireAdmin();

  const parsed = timelineSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues.map((e) => e.message).join(', ') };
  }

  try {
    const event = await prisma.timelineEvent.create({ data: parsed.data });
    revalidatePath('/');
    revalidatePath('/admin/timeline');
    return { success: true, id: event.id };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to create event' };
  }
}

export async function updateTimeline(id: string, data: TimelineFormData): Promise<ActionResult> {
  await requireAdmin();

  const parsed = timelineSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues.map((e) => e.message).join(', ') };
  }

  try {
    const event = await prisma.timelineEvent.update({ where: { id }, data: parsed.data });
    revalidatePath('/');
    revalidatePath('/admin/timeline');
    return { success: true, id: event.id };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to update event' };
  }
}

export async function deleteTimeline(id: string): Promise<ActionResult> {
  await requireAdmin();

  try {
    await prisma.timelineEvent.delete({ where: { id } });
    revalidatePath('/');
    revalidatePath('/admin/timeline');
    return { success: true, id };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to delete event' };
  }
}

export async function getTimelineEvents() {
  return prisma.timelineEvent.findMany({ orderBy: { sortOrder: 'asc' } });
}
