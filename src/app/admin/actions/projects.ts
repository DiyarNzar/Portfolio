'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/require-admin';
import { projectSchema, type ProjectFormData } from '@/lib/schemas';

export type ActionResult = { success: true; id: string } | { success: false; error: string };

export async function createProject(data: ProjectFormData): Promise<ActionResult> {
  await requireAdmin();

  const parsed = projectSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues.map((e) => e.message).join(', ') };
  }

  const { tags, liveUrl, secondBadge, secondBadgeColor, ...rest } = parsed.data;

  try {
    const project = await prisma.project.create({
      data: {
        ...rest,
        liveUrl: liveUrl || null,
        secondBadge: secondBadge || null,
        secondBadgeColor: secondBadgeColor || null,
        tags: {
          create: tags.map((t) => ({ label: t.label, color: t.color })),
        },
      },
    });

    revalidatePath('/');
    revalidatePath('/admin/projects');
    return { success: true, id: project.id };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to create project';
    if (message.includes('Unique constraint')) {
      return { success: false, error: 'A project with this slug already exists.' };
    }
    return { success: false, error: message };
  }
}

export async function updateProject(id: string, data: ProjectFormData): Promise<ActionResult> {
  await requireAdmin();

  const parsed = projectSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues.map((e) => e.message).join(', ') };
  }

  const { tags, liveUrl, secondBadge, secondBadgeColor, ...rest } = parsed.data;

  try {
    // Delete old tags and recreate
    await prisma.projectTag.deleteMany({ where: { projectId: id } });

    const project = await prisma.project.update({
      where: { id },
      data: {
        ...rest,
        liveUrl: liveUrl || null,
        secondBadge: secondBadge || null,
        secondBadgeColor: secondBadgeColor || null,
        tags: {
          create: tags.map((t) => ({ label: t.label, color: t.color })),
        },
      },
    });

    revalidatePath('/');
    revalidatePath('/admin/projects');
    return { success: true, id: project.id };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to update project' };
  }
}

export async function deleteProject(id: string): Promise<ActionResult> {
  await requireAdmin();

  try {
    await prisma.project.delete({ where: { id } });
    revalidatePath('/');
    revalidatePath('/admin/projects');
    return { success: true, id };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to delete project' };
  }
}

export async function getProjects() {
  return prisma.project.findMany({
    include: { tags: true },
    orderBy: { sortOrder: 'asc' },
  });
}
