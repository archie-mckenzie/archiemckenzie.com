import { createNextMiddleware } from 'gt-next/middleware'

export default createNextMiddleware();

export const config = {
  matcher: [
    /*
      * Match all request paths except for the ones starting with:
      * - api (API routes)
      * - icon (shared site icon)
      * - _next (internal files)
      * - static files
      */
    "/((?!api|static|icon$|.*\\..*|_next).*)",
  ],
}
