import { NextRequest } from 'next/server';
import { checkRateLimit, getClientIp } from '@/lib/api-security';

export const runtime = 'edge';

const API_URL = 'https://mcdwrapper-c28e8b77.fastapicloud.dev';
const GUID_RE = /^[A-Za-z0-9_-]{10,100}$/;

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const { allowed } = checkRateLimit(ip, 20, 60000);
  if (!allowed) {
    return new Response('Too many requests. Try again later.', { status: 429 });
  }

  const docsUri = req.nextUrl.searchParams.get('docsUri') || '';
  const certreqinfoguid = req.nextUrl.searchParams.get('certreqinfoguid') || '';
  if (!GUID_RE.test(docsUri) || !GUID_RE.test(certreqinfoguid)) {
    return new Response('Invalid parameters', { status: 400 });
  }

  try {
    const url = `${API_URL}/pdf?docsUri=${encodeURIComponent(docsUri)}&certreqinfoguid=${encodeURIComponent(certreqinfoguid)}`;
    const res = await fetch(url);
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.toLowerCase().includes('pdf')) {
      return new Response('PDF not found', { status: 404 });
    }
    const buf = await res.arrayBuffer();
    return new Response(buf, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'inline',
      },
    });
  } catch {
    return new Response('Failed to fetch PDF', { status: 502 });
  }
}
