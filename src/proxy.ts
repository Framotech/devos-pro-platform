import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

const isAdminRoute = createRouteMatcher(['/admin(.*)']);
const isApiRoute = createRouteMatcher(['/api(.*)']);
const isProtectedApiRoute = createRouteMatcher(['/api/leads(.*)', '/api/revenue(.*)']);
const isPublicApiReadRoute = createRouteMatcher([
  '/api/config',
  '/api/courses(.*)',
  '/api/events(.*)',
  '/api/experience(.*)',
  '/api/lab(.*)',
  '/api/posts(.*)',
  '/api/projects(.*)',
  '/api/skills(.*)',
  '/api/studio(.*)',
  '/api/testimonials(.*)',
  '/api/videos(.*)',
]);
const isPublicApiWriteRoute = createRouteMatcher(['/api/contact(.*)', '/api/testimonials']);
const isPublicRoute = createRouteMatcher([
  '/',
  '/projects(.*)',
  '/blog(.*)',
  '/academy(.*)',
  '/contact(.*)',
  '/sign-in(.*)',
  '/admin/sign-in(.*)',
]);

export default clerkMiddleware(async (auth, req) => {
  if (isApiRoute(req)) {
    if (isProtectedApiRoute(req)) {
      await auth.protect();
      return;
    }

    if (req.method === 'GET' && isPublicApiReadRoute(req)) {
      return;
    }

    if (req.method === 'POST' && isPublicApiWriteRoute(req)) {
      return;
    }

    await auth.protect();
    return;
  }

  if (!isPublicRoute(req) && isAdminRoute(req)) {
    const signInUrl = new URL('/admin/sign-in', req.url);
    signInUrl.searchParams.set('redirect_url', req.url);
    await auth.protect({ unauthenticatedUrl: signInUrl.toString() });
  }
});

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
