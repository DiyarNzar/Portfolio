import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import SkillForm from '@/app/admin/_components/SkillForm';
import type { SkillFormData } from '@/lib/schemas';

export default async function EditSkillPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const skill = await prisma.skill.findUnique({ where: { id } });
  if (!skill) notFound();

  const defaults: SkillFormData = {
    name: skill.name,
    detail: skill.detail,
    level: skill.level,
    category: skill.category,
    icon: skill.icon,
    color: skill.color,
    sortOrder: skill.sortOrder,
  };

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold text-white">Edit Skill</h1>
      <div className="max-w-2xl rounded-2xl border border-white/6 bg-white/2 p-6">
        <SkillForm defaultValues={defaults} skillId={id} />
      </div>
    </div>
  );
}
