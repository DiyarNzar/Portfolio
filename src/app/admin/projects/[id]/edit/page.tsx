import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import ProjectForm from '../../../_components/ProjectForm';
import type { ProjectFormData } from '@/lib/schemas';

export const metadata = { title: 'Edit Project — Admin' };

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = await prisma.project.findUnique({
    where: { id },
    include: { tags: true },
  });

  if (!project) notFound();

  const defaultValues: ProjectFormData = {
    slug: project.slug,
    title: project.title,
    subtitle: project.subtitle,
    description: project.description,
    icon: project.icon,
    gradient: project.gradient,
    codePreview: project.codePreview,
    badge: project.badge,
    badgeGradient: project.badgeGradient,
    githubUrl: project.githubUrl,
    liveUrl: project.liveUrl ?? '',
    comingSoon: project.comingSoon,
    hidden: project.hidden,
    tags: project.tags.map((t) => ({ label: t.label, color: t.color })),
    secondBadge: project.secondBadge ?? '',
    secondBadgeColor: project.secondBadgeColor ?? '',
    sortOrder: project.sortOrder,
  };

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold text-white">Edit: {project.title}</h1>
      <div className="rounded-2xl border border-white/6 bg-white/2 p-6 backdrop-blur-xl lg:p-8">
        <ProjectForm defaultValues={defaultValues} projectId={project.id} />
      </div>
    </div>
  );
}
