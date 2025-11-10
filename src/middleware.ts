import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const url = request.nextUrl;

  // Internally changes the destination of the request while keeping the URL the same for the user.
  if (url.pathname === "/about-us") {
    return NextResponse.rewrite(new URL("/about", request.url));
  }

  // Externally changes the URL and navigates the user to a different page.
  if (url.pathname === "/terms") {
    return NextResponse.redirect(new URL("/terms-and-conditions", request.url));
  }

  // Otherwise,
  const response = NextResponse.next();
  response.headers.set("x-header-from-middleware", "hello");
  return response;
}

// There are two ways to define which paths Middleware will run on:
// 1. Custom matcher config (https://nextjs.org/docs/pages/building-your-application/routing/middleware#matcher)
// 2. Conditional statements (if, switch, etc.) as shown in the example above.

// ================================================================================================

// Handling CORS in Middleware

/*

const allowedOrigins = ["https://www.google.com"];

export function middleware(request: NextRequest) {
  // Check the origin from the incoming request.
  const origin = request.headers.get("origin") ?? "";
  const isAllowedOrigin = allowedOrigins.includes(origin);

  const response = NextResponse.next();

  // Handle simple requests
  if (isAllowedOrigin) response.headers.set("Access-Control-Allow-Origin", origin);

  return response;
}

*/

// You can test CORS handling by trying fetch('http://localhost:3000/api/products')
// from different origins. For example:
// - From https://www.google.com console: You will see the 'Access-Control-Allow-Origin' header set.
// - From another origin console: The 'Access-Control-Allow-Origin' header will not be set.

// This is a very simple example. In a real-world application, you would also need to handle preflight requests, 'Access-Control-Allow-Methods', 'Access-Control-Allow-Headers', and 'Access-Control-Allow-Credentials' headers.
// For more information, see https://nextjs.org/docs/pages/building-your-application/routing/middleware#cors
