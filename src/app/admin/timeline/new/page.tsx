import TimelineForm from '@/app/admin/_components/TimelineForm';

export default function NewTimelinePage() {
  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold text-white">New Timeline Event</h1>
      <div className="max-w-2xl rounded-2xl border border-white/6 bg-white/2 p-6">
        <TimelineForm />
      </div>
    </div>
  );
}
