// Auth callback route — disabled in frontend-only mode
// Replace with real Supabase OAuth callback when connecting backend

import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { origin } = new URL(request.url);
  // Just redirect to home in demo mode
  return NextResponse.redirect(`${origin}/`);
}
