import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit, getClientIp } from '@/lib/api-security';

export const runtime = 'edge';

const API_URL = 'https://mcdwrapper-c28e8b77.fastapicloud.dev';

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const { allowed } = checkRateLimit(ip, 20, 60000);
  if (!allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Try again later.' },
      { status: 429 }
    );
  }

  const regNumber = req.nextUrl.searchParams.get('regNumber') || '';
  if (!/^\d{5,30}$/.test(regNumber)) {
    return NextResponse.json({ error: 'Invalid registration number' }, { status: 400 });
  }

  try {
    const res = await fetch(`${API_URL}/documents?regNumber=${encodeURIComponent(regNumber)}`);
    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch documents' }, { status: 502 });
  }
}
