import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import TimelineForm from '@/app/admin/_components/TimelineForm';
import type { TimelineFormData } from '@/lib/schemas';

export default async function EditTimelinePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const event = await prisma.timelineEvent.findUnique({ where: { id } });
  if (!event) notFound();

  const defaults: TimelineFormData = {
    year: event.year,
    title: event.title,
    description: event.description ?? '',
    color: event.color ?? 'cyan',
    isCurrent: event.isCurrent,
    sortOrder: event.sortOrder,
  };

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold text-white">Edit Timeline Event</h1>
      <div className="max-w-2xl rounded-2xl border border-white/6 bg-white/2 p-6">
        <TimelineForm defaultValues={defaults} eventId={id} />
      </div>
    </div>
  );
}
