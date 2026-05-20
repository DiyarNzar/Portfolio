'use client';

/* ═══════════════════════════════════════════════
   Chat Trigger — Nearly invisible period in footer
   Dispatches a custom event to toggle SubconsciousChat.
   ═══════════════════════════════════════════════ */

export default function ChatTrigger() {
  return (
    <button
      onClick={() => window.dispatchEvent(new CustomEvent('toggle-subchat'))}
      className="cursor-default text-neutral-500/40 transition-opacity duration-500 hover:text-neutral-400/70 dark:text-neutral-500/40 dark:hover:text-neutral-300/60"
      aria-label="Toggle hidden AI chat"
      title=""
    >
      .
    </button>
  );
}
