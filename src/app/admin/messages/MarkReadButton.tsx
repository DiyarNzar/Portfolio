'use client';

import { useTransition } from 'react';
import { markMessageRead } from '@/app/admin/actions/messages';
import { toast } from 'sonner';

export default function MarkReadButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      disabled={isPending}
      onClick={() =>
        startTransition(async () => {
          await markMessageRead(id);
          toast.success('Marked as read');
        })
      }
      className="rounded-lg px-3 py-1.5 text-xs font-medium text-cyan-400 transition-colors hover:bg-cyan-500/10 disabled:opacity-50"
    >
      {isPending ? '…' : 'Mark read'}
    </button>
  );
}
