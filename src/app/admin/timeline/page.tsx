import Link from 'next/link';
import { getTimelineEvents } from '@/app/admin/actions/timeline';
import { deleteTimeline } from '@/app/admin/actions/timeline';
import DeleteButton from '@/app/admin/_components/DeleteButton';
import { Plus } from 'lucide-react';

export default async function TimelinePage() {
  const events = await getTimelineEvents();

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Timeline Events</h1>
          <p className="text-sm text-neutral-500">{events.length} events</p>
        </div>
        <Link
          href="/admin/timeline/new"
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-500/15 px-5 py-2.5 text-sm font-semibold text-cyan-400 ring-1 ring-cyan-500/25 transition-all hover:bg-cyan-500/25"
        >
          <Plus size={16} /> Add Event
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/6 bg-white/2">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/6 text-xs uppercase tracking-wider text-neutral-500">
              <th className="px-5 py-3">Year</th>
              <th className="px-5 py-3">Title</th>
              <th className="px-5 py-3">Color</th>
              <th className="px-5 py-3">Current</th>
              <th className="px-5 py-3">Order</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/4">
            {events.map((event) => (
              <tr key={event.id} className="transition-colors hover:bg-white/2">
                <td className="whitespace-nowrap px-5 py-3 font-mono text-white">{event.year}</td>
                <td className="px-5 py-3 text-neutral-300">{event.title}</td>
                <td className="px-5 py-3">
                  <span
                    className="inline-block h-4 w-4 rounded-full"
                    style={{ backgroundColor: event.color ?? '#06b6d4' }}
                  />
                </td>
                <td className="px-5 py-3">
                  {event.isCurrent ? (
                    <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-400 ring-1 ring-emerald-500/25">
                      Active
                    </span>
                  ) : (
                    <span className="text-neutral-600">—</span>
                  )}
                </td>
                <td className="px-5 py-3 font-mono text-neutral-500">{event.sortOrder}</td>
                <td className="px-5 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/timeline/${event.id}/edit`}
                      className="rounded-lg px-3 py-1.5 text-xs font-medium text-neutral-400 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      Edit
                    </Link>
                    <DeleteButton id={event.id} deleteAction={deleteTimeline} label="event" />
                  </div>
                </td>
              </tr>
            ))}
            {events.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-neutral-600">
                  No timeline events yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
