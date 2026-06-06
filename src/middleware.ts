// Middleware disabled — no auth/session checks in frontend-only mode
// Re-enable when connecting Supabase backend

import { type NextRequest, NextResponse } from 'next/server';

export async function middleware(request: NextRequest) {
  // Pass through all requests without any auth/session checks
  return NextResponse.next();
}

export const config = {
  matcher: [],
};
