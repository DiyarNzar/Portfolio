'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { timelineSchema, type TimelineFormData } from '@/lib/schemas';
import { createTimeline, updateTimeline, type ActionResult } from '@/app/admin/actions/timeline';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { toast } from 'sonner';

interface TimelineFormProps {
  defaultValues?: TimelineFormData;
  eventId?: string;
}

const inputClass =
  'w-full rounded-xl border border-white/8 bg-white/3 px-4 py-2.5 text-sm text-white placeholder-neutral-600 outline-none transition-all focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20';
const labelClass = 'mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-500';
const errorClass = 'mt-1 text-xs text-red-400';

export default function TimelineForm({ defaultValues, eventId }: TimelineFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const isEditing = Boolean(eventId);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TimelineFormData>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(timelineSchema) as any,
    defaultValues: defaultValues ?? {
      year: '',
      title: '',
      description: '',
      color: 'cyan',
      isCurrent: false,
      sortOrder: 0,
    },
  });

  const onSubmit = (data: TimelineFormData) => {
    startTransition(async () => {
      let result: ActionResult;
      if (isEditing && eventId) {
        result = await updateTimeline(eventId, data);
      } else {
        result = await createTimeline(data);
      }

      if (result.success) {
        toast.success(isEditing ? 'Event updated' : 'Event created');
        router.push('/admin/timeline');
        router.refresh();
      } else {
        toast.error(result.error);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className={labelClass}>Year</label>
          <input {...register('year')} placeholder="2026" className={inputClass} />
          {errors.year && <p className={errorClass}>{errors.year.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Color</label>
          <input {...register('color')} placeholder="cyan" className={inputClass} />
          {errors.color && <p className={errorClass}>{errors.color.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Sort Order</label>
          <input {...register('sortOrder')} type="number" className={inputClass} />
        </div>
      </div>

      <div>
        <label className={labelClass}>Title</label>
        <input {...register('title')} placeholder="Event title" className={inputClass} />
        {errors.title && <p className={errorClass}>{errors.title.message}</p>}
      </div>

      <div>
        <label className={labelClass}>Description</label>
        <textarea
          {...register('description')}
          rows={4}
          placeholder="Describe this event..."
          className={`${inputClass} resize-none`}
        />
        {errors.description && <p className={errorClass}>{errors.description.message}</p>}
      </div>

      <label className="flex items-center gap-2 text-sm text-neutral-400">
        <input type="checkbox" {...register('isCurrent')} className="rounded border-white/10 bg-white/5 text-cyan-500" />
        Current / Active
      </label>

      <div className="flex items-center gap-3 border-t border-white/6 pt-6">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-500/15 px-6 py-2.5 text-sm font-semibold text-cyan-400 ring-1 ring-cyan-500/25 transition-all hover:bg-cyan-500/25 disabled:opacity-50"
        >
          {isPending ? 'Saving…' : isEditing ? 'Update Event' : 'Create Event'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-xl px-6 py-2.5 text-sm text-neutral-400 transition-colors hover:bg-white/4 hover:text-white"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
