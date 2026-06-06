// Supabase middleware STUB — no session management
// Replace with real Supabase middleware when connecting backend

import { type NextRequest, NextResponse } from 'next/server';

export async function updateSession(request: NextRequest) {
  return NextResponse.next();
}
