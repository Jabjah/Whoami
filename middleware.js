// Vercel Routing Middleware: asks for a password before serving any part of the site.
// Set SITE_PASSWORD in the Vercel project's environment variables. Any username is accepted.
// If SITE_PASSWORD is not set the site stays locked.
import { next } from '@vercel/functions';

export const config = {
  matcher: '/(.*)',
};

function sameString(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export default function middleware(request) {
  const expected = process.env.SITE_PASSWORD;
  const header = request.headers.get('authorization') ?? '';

  if (expected && header.startsWith('Basic ')) {
    let decoded = '';
    try {
      decoded = atob(header.slice('Basic '.length));
    } catch {
      decoded = '';
    }
    const idx = decoded.indexOf(':');
    if (idx !== -1 && sameString(decoded.slice(idx + 1), expected)) {
      return next();
    }
  }

  return new Response('Password required.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Private", charset="UTF-8"',
      'Cache-Control': 'no-store',
    },
  });
}
