'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { skillSchema, type SkillFormData } from '@/lib/schemas';
import { createSkill, updateSkill, type ActionResult } from '@/app/admin/actions/skills';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { toast } from 'sonner';

interface SkillFormProps {
  defaultValues?: SkillFormData;
  skillId?: string;
}

const inputClass =
  'w-full rounded-xl border border-white/8 bg-white/3 px-4 py-2.5 text-sm text-white placeholder-neutral-600 outline-none transition-all focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20';
const labelClass = 'mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-500';
const errorClass = 'mt-1 text-xs text-red-400';

export default function SkillForm({ defaultValues, skillId }: SkillFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const isEditing = Boolean(skillId);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SkillFormData>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(skillSchema) as any,
    defaultValues: defaultValues ?? {
      name: '',
      detail: '',
      level: 2,
      category: '',
      icon: '',
      color: '',
      sortOrder: 0,
    },
  });

  const onSubmit = (data: SkillFormData) => {
    startTransition(async () => {
      let result: ActionResult;
      if (isEditing && skillId) {
        result = await updateSkill(skillId, data);
      } else {
        result = await createSkill(data);
      }

      if (result.success) {
        toast.success(isEditing ? 'Skill updated' : 'Skill created');
        router.push('/admin/skills');
        router.refresh();
      } else {
        toast.error(result.error);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Name</label>
          <input {...register('name')} placeholder="TypeScript" className={inputClass} />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Category</label>
          <input {...register('category')} placeholder="Languages" className={inputClass} />
          {errors.category && <p className={errorClass}>{errors.category.message}</p>}
        </div>
      </div>

      <div>
        <label className={labelClass}>Detail</label>
        <input {...register('detail')} placeholder="Short detail about the skill" className={inputClass} />
        {errors.detail && <p className={errorClass}>{errors.detail.message}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className={labelClass}>Icon (lucide name)</label>
          <input {...register('icon')} placeholder="code-2" className={inputClass} />
          {errors.icon && <p className={errorClass}>{errors.icon.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Color</label>
          <input {...register('color')} placeholder="from-cyan-500 to-blue-500" className={inputClass} />
          {errors.color && <p className={errorClass}>{errors.color.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Level (1–4)</label>
          <input {...register('level')} type="number" min={1} max={4} className={inputClass} />
          {errors.level && <p className={errorClass}>{errors.level.message}</p>}
        </div>
      </div>

      <div className="w-32">
        <label className={labelClass}>Sort Order</label>
        <input {...register('sortOrder')} type="number" className={inputClass} />
      </div>

      <div className="flex items-center gap-3 border-t border-white/6 pt-6">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-500/15 px-6 py-2.5 text-sm font-semibold text-cyan-400 ring-1 ring-cyan-500/25 transition-all hover:bg-cyan-500/25 disabled:opacity-50"
        >
          {isPending ? 'Saving…' : isEditing ? 'Update Skill' : 'Create Skill'}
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
