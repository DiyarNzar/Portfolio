import Link from 'next/link';
import { Plus, Pencil } from 'lucide-react';
import { getProjects } from '../actions/projects';
import { deleteProject } from '../actions/projects';
import DeleteButton from '../_components/DeleteButton';

export const metadata = { title: 'Projects — Admin' };

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Projects</h1>
        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-400 ring-1 ring-cyan-500/20 transition-all hover:bg-cyan-500/20"
        >
          <Plus className="h-4 w-4" />
          Add Project
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-2xl border border-white/6 bg-white/2 p-12 text-center backdrop-blur-xl">
          <p className="text-neutral-500">No projects yet. Add your first project above.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-white/6 bg-white/2 backdrop-blur-xl">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/6 text-left text-xs font-medium uppercase tracking-wider text-neutral-500">
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Slug</th>
                <th className="px-6 py-4">Tags</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/4">
              {projects.map((project) => (
                <tr key={project.id} className="transition-colors hover:bg-white/2">
                  <td className="px-6 py-4 font-medium text-white">{project.title}</td>
                  <td className="px-6 py-4 font-mono text-xs text-neutral-500">{project.slug}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag.id}
                          className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-neutral-400"
                        >
                          {tag.label}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="text-[10px] text-neutral-600">+{project.tags.length - 3}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {project.hidden ? (
                      <span className="rounded-full bg-red-500/10 px-2 py-0.5 text-xs text-red-400">Hidden</span>
                    ) : project.comingSoon ? (
                      <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-xs text-amber-400">Coming Soon</span>
                    ) : (
                      <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs text-emerald-400">Published</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <Link
                        href={`/admin/projects/${project.id}/edit`}
                        className="rounded-lg p-2 text-neutral-500 transition-colors hover:bg-white/6 hover:text-white"
                        aria-label={`Edit ${project.title}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                      <DeleteButton id={project.id} label={project.title} deleteAction={deleteProject} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
