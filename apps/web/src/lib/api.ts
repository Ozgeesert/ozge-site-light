import type { ContactInput } from '../types';

const BASE = import.meta.env.VITE_API_URL ?? '';

export async function sendContact(
  input: ContactInput,
): Promise<{ ok: boolean; message: string }> {
  const res = await fetch(`${BASE}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });

  const data = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    message?: string;
    error?: { message?: string };
  };

  if (!res.ok) {
    throw new Error(data?.error?.message ?? 'Failed to send message');
  }
  return { ok: Boolean(data.ok), message: data.message ?? 'Sent' };
}
