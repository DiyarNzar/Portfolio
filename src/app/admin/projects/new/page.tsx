import ProjectForm from '../../_components/ProjectForm';

export const metadata = { title: 'New Project — Admin' };

export default function NewProjectPage() {
  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold text-white">New Project</h1>
      <div className="rounded-2xl border border-white/6 bg-white/2 p-6 backdrop-blur-xl lg:p-8">
        <ProjectForm />
      </div>
    </div>
  );
}
