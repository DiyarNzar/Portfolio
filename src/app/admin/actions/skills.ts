'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/require-admin';
import { skillSchema, type SkillFormData } from '@/lib/schemas';

export type ActionResult = { success: true; id: string } | { success: false; error: string };

export async function createSkill(data: SkillFormData): Promise<ActionResult> {
  await requireAdmin();

  const parsed = skillSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues.map((e) => e.message).join(', ') };
  }

  try {
    const skill = await prisma.skill.create({ data: parsed.data });
    revalidatePath('/');
    revalidatePath('/admin/skills');
    return { success: true, id: skill.id };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to create skill' };
  }
}

export async function updateSkill(id: string, data: SkillFormData): Promise<ActionResult> {
  await requireAdmin();

  const parsed = skillSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues.map((e) => e.message).join(', ') };
  }

  try {
    const skill = await prisma.skill.update({ where: { id }, data: parsed.data });
    revalidatePath('/');
    revalidatePath('/admin/skills');
    return { success: true, id: skill.id };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to update skill' };
  }
}

export async function deleteSkill(id: string): Promise<ActionResult> {
  await requireAdmin();

  try {
    await prisma.skill.delete({ where: { id } });
    revalidatePath('/');
    revalidatePath('/admin/skills');
    return { success: true, id };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to delete skill' };
  }
}

export async function getSkills() {
  return prisma.skill.findMany({ orderBy: [{ category: 'asc' }, { sortOrder: 'asc' }] });
}
