import { NextResponse, type NextRequest } from 'next/server';
import { isValidExperience } from '@/lib/experiences';

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (pathname !== '/' && pathname.endsWith('/')) {
    const cleanUrl = request.nextUrl.clone();
    cleanUrl.pathname = pathname.slice(0, -1);
    return NextResponse.redirect(cleanUrl, 308);
  }

  const response = NextResponse.next();

  if (pathname === '/') {
    const queryExp = searchParams.get('exp');
    if (isValidExperience(queryExp)) {
      response.cookies.set('velora_exp', queryExp, {
        path: '/',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 365,
      });
    }
  }

  return response;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
