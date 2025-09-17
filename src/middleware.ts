import createMiddleware from "next-intl/middleware";
import {NextRequest} from 'next/server';

export default function(req: NextRequest) {
  const {pathname} = req.nextUrl;
  const isPublicAsset =
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/api/') ||
    pathname.startsWith('/images/') ||
    pathname.startsWith('/favicon.ico');
  if (isPublicAsset) {
    return;
  }
  return createMiddleware({
    locales: ['en', 'hi', 'ta'],
    defaultLocale: 'en',
  })(req);
}

export const config = {
  matcher: ['/((?!_next|.*\\..*).*)'],
};
