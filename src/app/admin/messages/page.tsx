import { getMessages, markMessageRead, deleteMessage } from '@/app/admin/actions/messages';
import DeleteButton from '@/app/admin/_components/DeleteButton';
import MarkReadButton from '@/app/admin/messages/MarkReadButton';
import { Mail, MailOpen } from 'lucide-react';

export default async function MessagesPage() {
  const messages = await getMessages();
  const unread = messages.filter((m) => !m.read).length;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Messages</h1>
        <p className="text-sm text-neutral-500">
          {messages.length} total &middot; {unread} unread
        </p>
      </div>

      <div className="space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`rounded-2xl border p-5 transition-colors ${
              msg.read
                ? 'border-white/6 bg-white/2'
                : 'border-cyan-500/15 bg-cyan-500/3'
            }`}
          >
            <div className="mb-2 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                {msg.read ? (
                  <MailOpen size={16} className="text-neutral-600" />
                ) : (
                  <Mail size={16} className="text-cyan-400" />
                )}
                <div>
                  <span className="font-medium text-white">{msg.name}</span>
                  <span className="ml-2 text-sm text-neutral-500">{msg.email}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <time className="text-xs text-neutral-600">
                  {new Date(msg.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </time>
                {!msg.read && <MarkReadButton id={msg.id} />}
                <DeleteButton id={msg.id} deleteAction={deleteMessage} label="message" />
              </div>
            </div>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-neutral-400">
              {msg.message}
            </p>
          </div>
        ))}

        {messages.length === 0 && (
          <div className="rounded-2xl border border-white/6 bg-white/2 px-5 py-12 text-center text-neutral-600">
            No messages yet.
          </div>
        )}
      </div>
    </div>
  );
}
