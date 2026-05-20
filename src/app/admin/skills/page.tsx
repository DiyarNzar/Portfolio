import Link from 'next/link';
import { getSkills } from '@/app/admin/actions/skills';
import { deleteSkill } from '@/app/admin/actions/skills';
import DeleteButton from '@/app/admin/_components/DeleteButton';
import { Plus } from 'lucide-react';

export default async function SkillsPage() {
  const skills = await getSkills();

  const grouped = skills.reduce<Record<string, typeof skills>>((acc, skill) => {
    const cat = skill.category;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Skills</h1>
          <p className="text-sm text-neutral-500">{skills.length} skills across {Object.keys(grouped).length} categories</p>
        </div>
        <Link
          href="/admin/skills/new"
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-500/15 px-5 py-2.5 text-sm font-semibold text-cyan-400 ring-1 ring-cyan-500/25 transition-all hover:bg-cyan-500/25"
        >
          <Plus size={16} /> Add Skill
        </Link>
      </div>

      {Object.entries(grouped).map(([category, catSkills]) => (
        <div key={category} className="mb-8">
          <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-neutral-500">{category}</h2>
          <div className="overflow-hidden rounded-2xl border border-white/6 bg-white/2">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/6 text-xs uppercase tracking-wider text-neutral-500">
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Detail</th>
                  <th className="px-5 py-3">Icon</th>
                  <th className="px-5 py-3">Level</th>
                  <th className="px-5 py-3">Order</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/4">
                {catSkills.map((skill) => (
                  <tr key={skill.id} className="transition-colors hover:bg-white/2">
                    <td className="whitespace-nowrap px-5 py-3 font-medium text-white">{skill.name}</td>
                    <td className="px-5 py-3 text-neutral-400">{skill.detail}</td>
                    <td className="px-5 py-3 font-mono text-xs text-neutral-500">{skill.icon}</td>
                    <td className="px-5 py-3">
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4].map((n) => (
                          <span
                            key={n}
                            className={`h-1.5 w-3 rounded-full ${n <= skill.level ? 'bg-cyan-400' : 'bg-white/10'}`}
                          />
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-3 font-mono text-neutral-500">{skill.sortOrder}</td>
                    <td className="px-5 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/skills/${skill.id}/edit`}
                          className="rounded-lg px-3 py-1.5 text-xs font-medium text-neutral-400 transition-colors hover:bg-white/5 hover:text-white"
                        >
                          Edit
                        </Link>
                        <DeleteButton id={skill.id} deleteAction={deleteSkill} label="skill" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {skills.length === 0 && (
        <div className="rounded-2xl border border-white/6 bg-white/2 px-5 py-12 text-center text-neutral-600">
          No skills yet.
        </div>
      )}
    </div>
  );
}
