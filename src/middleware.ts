import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Tela inicial do app (pós-login e raiz).
const HOME = '/health-schedule/home';

// Rotas públicas (acessíveis sem login).
const publicRoutes = ['/auth'];

// Prefixos das rotas funcionais do app. Tudo fora disso (landing do template,
// dashboards demo, content-*, documentation, demos, etc.) é redirecionado.
const appRoutes = [
  '/health-schedule',
  '/health-professional',
  '/health-insurance',
  '/health-items',
  '/health-patient',
  '/users',
  '/accounts',
  '/medical-care',
  '/benefits',
  '/orders',
  '/financial',
];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const getCookie = (name: string): string | null => {
    const cookies = req.headers.get('cookie');
    if (!cookies) return null;
    const match = cookies.match(new RegExp(`(^| )${name}=([^;]+)`));
    return match ? decodeURIComponent(match[2]) : null;
  };

  // Deixa as rotas de API passarem (helpers do template; sem bloqueio de página).
  if (pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  const cookieToken = getCookie('token');
  const isPublic = publicRoutes.some((route) => pathname.startsWith(route));
  const isAppRoute = appRoutes.some((route) => pathname.startsWith(route));

  // Rota pública: usuário logado vai para a home; caso contrário, segue.
  if (isPublic) {
    if (cookieToken) {
      return NextResponse.redirect(new URL(HOME, req.url));
    }
    return NextResponse.next();
  }

  // Rota privada sem token → login.
  if (!cookieToken) {
    return NextResponse.redirect(new URL('/auth', req.url));
  }

  // Autenticado: só permite as rotas funcionais. Qualquer outra (incluindo a
  // raiz "/" e as páginas de demonstração do template) volta para a home.
  if (!isAppRoute) {
    return NextResponse.redirect(new URL(HOME, req.url));
  }

  return NextResponse.next();
}

// Configuração do middleware
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|_next/data|.*\\..*).*)', // Todas as rotas sem extensão, exceto API e estáticos
    '/api/:path*', // Rotas da API
  ],
};
