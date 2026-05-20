import { z } from 'zod';

/* ════════════════════════════════════════════════
   Environment Variable Validation — Single Source of Truth
   Validated at import time via Zod. App will fail-fast
   with descriptive errors if required vars are missing.
   ════════════════════════════════════════════════ */

/* ── Server-only env vars (never shipped to client) ── */

const serverSchema = z.object({
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  AUTH_SECRET: z.string().min(1, 'AUTH_SECRET is required'),
  AUTH_GITHUB_ID: z.string().min(1, 'AUTH_GITHUB_ID is required'),
  AUTH_GITHUB_SECRET: z.string().min(1, 'AUTH_GITHUB_SECRET is required'),
  ADMIN_EMAIL: z.string().email('ADMIN_EMAIL must be a valid email'),
});

/* ── Public env vars (NEXT_PUBLIC_* — safe for client) ── */

const publicSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
  NEXT_PUBLIC_LINKEDIN_URL: z.string().url().optional(),
  NEXT_PUBLIC_FORMSPREE_ID: z.string().optional(),
});

/* ── Parse & export ── */

function parseEnv() {
  const server = serverSchema.safeParse(process.env);
  const client = publicSchema.safeParse(process.env);

  if (!server.success) {
    const formatted = server.error.flatten().fieldErrors;
    console.error('❌ Missing server environment variables:', formatted);
    throw new Error(
      `Missing server environment variables:\n${JSON.stringify(formatted, null, 2)}`,
    );
  }

  if (!client.success) {
    const formatted = client.error.flatten().fieldErrors;
    console.error('❌ Invalid public environment variables:', formatted);
    throw new Error(
      `Invalid public environment variables:\n${JSON.stringify(formatted, null, 2)}`,
    );
  }

  return { ...server.data, ...client.data };
}

export const env = parseEnv();
