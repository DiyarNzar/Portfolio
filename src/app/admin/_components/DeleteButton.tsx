'use client';

import { Trash2 } from 'lucide-react';
import { useState, useTransition } from 'react';
import { toast } from 'sonner';

interface DeleteButtonProps {
  id: string;
  label: string;
  deleteAction: (id: string) => Promise<{ success: boolean; error?: string }>;
}

export default function DeleteButton({ id, label, deleteAction }: DeleteButtonProps) {
  const [confirming, setConfirming] = useState(false);
  const [isPending, startTransition] = useTransition();

  if (confirming) {
    return (
      <span className="inline-flex items-center gap-2">
        <button
          disabled={isPending}
          onClick={() =>
            startTransition(async () => {
              const result = await deleteAction(id);
              if (result.success) {
                toast.success(`${label} deleted`);
              } else {
                toast.error(result.error ?? 'Delete failed');
              }
              setConfirming(false);
            })
          }
          className="rounded-lg bg-red-500/15 px-3 py-1.5 text-xs font-medium text-red-400 transition-colors hover:bg-red-500/25 disabled:opacity-50"
        >
          {isPending ? 'Deleting…' : 'Confirm'}
        </button>
        <button
          onClick={() => setConfirming(false)}
          className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-neutral-400 transition-colors hover:bg-white/10"
        >
          Cancel
        </button>
      </span>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="rounded-lg p-2 text-neutral-500 transition-colors hover:bg-red-500/10 hover:text-red-400"
      aria-label={`Delete ${label}`}
    >
      <Trash2 className="h-4 w-4" />
    </button>
  );
}
