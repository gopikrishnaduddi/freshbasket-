// Supabase server client STUB — no actual connection
// Replace with real Supabase server client when connecting backend

export async function createClient() {
  console.warn('[FreshBasket] Supabase server client is disabled in frontend-only mode');
  return null as never;
}

export async function createServiceClient() {
  console.warn('[FreshBasket] Supabase service client is disabled in frontend-only mode');
  return null as never;
}
