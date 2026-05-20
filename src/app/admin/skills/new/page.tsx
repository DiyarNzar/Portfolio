import SkillForm from '@/app/admin/_components/SkillForm';

export default function NewSkillPage() {
  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold text-white">New Skill</h1>
      <div className="max-w-2xl rounded-2xl border border-white/6 bg-white/2 p-6">
        <SkillForm />
      </div>
    </div>
  );
}
