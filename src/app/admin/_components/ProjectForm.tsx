'use client';

import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { projectSchema, type ProjectFormData } from '@/lib/schemas';
import { createProject, updateProject, type ActionResult } from '@/app/admin/actions/projects';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { toast } from 'sonner';
import { Plus, X } from 'lucide-react';

interface ProjectFormProps {
  defaultValues?: ProjectFormData;
  projectId?: string;
}

const inputClass =
  'w-full rounded-xl border border-white/8 bg-white/3 px-4 py-2.5 text-sm text-white placeholder-neutral-600 outline-none transition-all focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20';
const labelClass = 'mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-500';
const errorClass = 'mt-1 text-xs text-red-400';

export default function ProjectForm({ defaultValues, projectId }: ProjectFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const isEditing = Boolean(projectId);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ProjectFormData>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(projectSchema) as any,
    defaultValues: defaultValues ?? {
      slug: '',
      title: '',
      subtitle: '',
      description: '',
      icon: 'Code2',
      gradient: 'from-slate-800 via-slate-900 to-slate-950',
      codePreview: [],
      badge: '',
      badgeGradient: 'from-cyan-500 to-blue-500',
      githubUrl: '',
      liveUrl: '',
      comingSoon: false,
      hidden: false,
      tags: [{ label: '', color: 'cyan' }],
      secondBadge: '',
      secondBadgeColor: '',
      sortOrder: 0,
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'tags' });

  const onSubmit = (data: ProjectFormData) => {
    startTransition(async () => {
      let result: ActionResult;
      if (isEditing && projectId) {
        result = await updateProject(projectId, data);
      } else {
        result = await createProject(data);
      }

      if (result.success) {
        toast.success(isEditing ? 'Project updated' : 'Project created');
        router.push('/admin/projects');
        router.refresh();
      } else {
        toast.error(result.error);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Title + Slug */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Title</label>
          <input {...register('title')} placeholder="My Awesome Project" className={inputClass} />
          {errors.title && <p className={errorClass}>{errors.title.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Slug</label>
          <input {...register('slug')} placeholder="my-awesome-project" className={inputClass} />
          {errors.slug && <p className={errorClass}>{errors.slug.message}</p>}
        </div>
      </div>

      {/* Subtitle */}
      <div>
        <label className={labelClass}>Subtitle</label>
        <input {...register('subtitle')} placeholder="Next.js App • Personal Project" className={inputClass} />
        {errors.subtitle && <p className={errorClass}>{errors.subtitle.message}</p>}
      </div>

      {/* Description */}
      <div>
        <label className={labelClass}>Description</label>
        <textarea
          {...register('description')}
          rows={4}
          placeholder="Describe what this project does..."
          className={`${inputClass} resize-none`}
        />
        {errors.description && <p className={errorClass}>{errors.description.message}</p>}
      </div>

      {/* Icon + Gradient */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Icon (Lucide name)</label>
          <input {...register('icon')} placeholder="Code2" className={inputClass} />
          {errors.icon && <p className={errorClass}>{errors.icon.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Gradient</label>
          <input {...register('gradient')} placeholder="from-slate-800 via-slate-900 to-slate-950" className={inputClass} />
        </div>
      </div>

      {/* Badge */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className={labelClass}>Badge</label>
          <input {...register('badge')} placeholder="Featured" className={inputClass} />
          {errors.badge && <p className={errorClass}>{errors.badge.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Badge Gradient</label>
          <input {...register('badgeGradient')} placeholder="from-cyan-500 to-blue-500" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Sort Order</label>
          <input {...register('sortOrder')} type="number" className={inputClass} />
        </div>
      </div>

      {/* URLs */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>GitHub URL</label>
          <input {...register('githubUrl')} placeholder="https://github.com/..." className={inputClass} />
          {errors.githubUrl && <p className={errorClass}>{errors.githubUrl.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Live URL (optional)</label>
          <input {...register('liveUrl')} placeholder="https://..." className={inputClass} />
          {errors.liveUrl && <p className={errorClass}>{errors.liveUrl.message}</p>}
        </div>
      </div>

      {/* Flags */}
      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm text-neutral-400">
          <input type="checkbox" {...register('comingSoon')} className="rounded border-white/10 bg-white/5 text-cyan-500" />
          Coming Soon
        </label>
        <label className="flex items-center gap-2 text-sm text-neutral-400">
          <input type="checkbox" {...register('hidden')} className="rounded border-white/10 bg-white/5 text-cyan-500" />
          Hidden
        </label>
      </div>

      {/* Tags */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className={labelClass}>Tags</label>
          <button
            type="button"
            onClick={() => append({ label: '', color: 'cyan' })}
            className="inline-flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300"
          >
            <Plus className="h-3 w-3" /> Add Tag
          </button>
        </div>
        {errors.tags && <p className={errorClass}>{typeof errors.tags.message === 'string' ? errors.tags.message : ''}</p>}
        <div className="space-y-2">
          {fields.map((field, index) => (
            <div key={field.id} className="flex items-center gap-2">
              <input
                {...register(`tags.${index}.label`)}
                placeholder="Tag label"
                className={`${inputClass} flex-1`}
              />
              <input
                {...register(`tags.${index}.color`)}
                placeholder="Color"
                className={`${inputClass} w-28`}
              />
              {fields.length > 1 && (
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="rounded-lg p-2 text-neutral-600 transition-colors hover:bg-red-500/10 hover:text-red-400"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Second Badge */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Second Badge (optional)</label>
          <input {...register('secondBadge')} placeholder="Enterprise-Grade" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Second Badge Color (optional)</label>
          <input {...register('secondBadgeColor')} placeholder="emerald" className={inputClass} />
        </div>
      </div>

      {/* Submit */}
      <div className="flex items-center gap-3 border-t border-white/6 pt-6">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-500/15 px-6 py-2.5 text-sm font-semibold text-cyan-400 ring-1 ring-cyan-500/25 transition-all hover:bg-cyan-500/25 disabled:opacity-50"
        >
          {isPending ? 'Saving…' : isEditing ? 'Update Project' : 'Create Project'}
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
