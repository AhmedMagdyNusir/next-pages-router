# Next.js Pages Router Summary

## Installation

```bash
npx create-next-app@latest
```

```bash
> dev: runs `next dev` to start Next.js in development mode.
> build: runs `next build` to build the application for production usage.
> start: runs `next start` to start a Next.js production server.
```

---

## Project Structure

Optionally, we have a `public` folder to store static assets such as images, fonts, etc.  
Files inside the `public` directory can then be referenced by your code starting from the base URL `/`.

Optionally, use the `src` folder.

Using the **App Router** is recommended but in this project, we'll use the **Pages Router**.

Inside the `src` folder we have the `pages` folder that includes the following files:

- `_app.tsx`: See notes inside it.
- `_document.tsx`: See notes inside it.
- `index.tsx`: The Home Page.

Learn more about Pages Routing Conventions in this section: https://nextjs.org/docs/getting-started/project-structure#pages-routing-conventions

---

## Routing

The router will automatically route files named `index` to the root of the directory.  
Example routes:

- `src/pages/index.tsx` → `/`
- `src/pages/users/index.tsx` → `/users`
- `src/pages/privacy-policy/index.tsx` → `/privacy-policy`

### Dynamic Routes

Dynamic segments can be created by wrapping a file or folder name in square brackets: `[segmentName]`.

For example, if you create a file called `src/pages/users/[id].tsx`, then it will be accessible at `/users/1`, `/users/2`, etc.

Dynamic segments can be accessed from `useRouter()`. See the file `src/pages/users/[id].tsx`.

To create a custom 404 page, you can create a `src/pages/404.tsx` file. This file is statically generated at build time (as well as 500).

---

## Linking and Navigating

The Next.js router allows you to do client-side route transitions between pages, similar to a single-page application.

```jsx
import Link from "next/link";

<Link href="/">Home</Link>;
```

**Important:**

Links to statically generated pages are preloaded when these links appear on the screen, improving performance.  
For server-rendered pages, data is fetched only when the link is clicked.

`router.push()` is used to programmatically navigate to a different page.

```jsx
const router = useRouter();
return <button onClick={() => router.push("/privacy-policy")}>Go to Privacy Policy</button>;
```

### Redirecting

`redirects` in `next.config.js` allows you to redirect an incoming request path to a different destination path.  
See the `redirects` function in the `next.config.js` file. The `redirects` runs before Middleware.

---

## API Routes

Any file inside the folder `src/pages/api` is mapped to `/api/*` and will be treated as an API endpoint instead of a page. See the `src/pages/api/products` as an example.

API Routes are same-origin only by default. You can customize such behavior by wrapping the request handler with the CORS request helpers: https://github.com/vercel/next.js/tree/canary/examples/api-routes-cors

For custom config for `bodyParser`, `externalResolver`, `responseLimit`, etc. https://github.com/vercel/next.js/tree/canary/examples/api-routes-cors

API Routes support dynamic routes and follow the same file naming rules used for pages (such as using square brackets `[id]`).

---

## Internationalization (i18n) Routing

You can add the `i18n` config to your `next.config.js` file.  
Then see notes about localization in the `src/pages/terms-and-conditions/index.tsx`.

See how we can handle the page direction in the `_app.tsx` file.

### Automatic Locale Detection

Based on the browser setting, Next.js will try to automatically detect which locale the user prefers based on the `Accept-Language` header. In the i18n config, you can set `localeDetection` to false to disable automatic locale detection.

Next.js allows setting a `NEXT_LOCALE` cookie. This cookie can be set using a language switcher, and when a user comes back to the site, it will leverage the locale specified in the cookie when redirecting from `/` to the correct locale location.

See the `changeAndSaveLocale` function in the `terms-and-conditions` page.

---

## Middlewares

Middleware allows you to run code before a request is completed. Then, based on the incoming request, you can modify the response by rewriting, redirecting, modifying the request or response headers, or responding directly. This can lead to significant improvements in performance, security, and user experience.

Use the file `middleware.ts` in the root of your project to define Middleware. For example, at the same level as `pages` or `app`, or inside `src` if applicable.

See the notes inside the `middleware.ts` file.

For more information about Middleware, see: https://nextjs.org/docs/pages/building-your-application/routing/middleware

---

## Rendering

By default, Next.js pre-renders every page. This means that Next.js generates HTML for each page in advance, improving performance and SEO.

Next.js has two forms of pre-rendering: **Static Generation** and **Server-side Rendering**.

- **Static Generation:** The HTML is generated at build time and will be reused on each request.
- **Server-side Rendering:** The HTML is generated on each request.

You can create a "hybrid" Next.js app by using Static Generation for most pages and Server-side Rendering for others.

Next.js recommends using Static Generation over Server-side Rendering for performance reasons. However, in some cases, Server-side Rendering might be the only option.

You can also use client-side data fetching along with Static Generation or Server-side Rendering, meaning some parts of a page can be rendered entirely by client-side JavaScript.

---

### Static Site Generation (SSG)

The page HTML is generated at build time. In production, the page HTML is generated when you run `next build`. This HTML will then be reused on each request and can be cached by a CDN.

By default, Next.js pre-renders pages using Static Generation without fetching data (like the `src/pages/privacy-policy/index.tsx` page).

If the page content depends on external data, Next.js allows you to export an async function called `getStaticProps` from the same file. This function gets called at build time and lets you pass fetched data to the page's props on pre-render.  
See the notes in `src/pages/users/ssg/index.tsx`.

In case of dynamic routes, if the page PATHS that are pre-rendered depend on external data, Next.js lets you export an async function called `getStaticPaths` from a dynamic page. This function gets called at build time and lets you specify which paths you want to pre-render.

You need to export `getStaticProps` so that you can fetch the data about the object with this `[id]` and use it to pre-render the page. See the notes in `src/pages/users/[id].tsx`.

In case of `getStaticPaths`, you have the option to either pre-generate all paths during the build process or generate them on demand as users request them: https://nextjs.org/docs/pages/building-your-application/data-fetching/get-static-paths#generating-paths-on-demand

Learn when to use Static Generation: https://nextjs.org/docs/pages/building-your-application/rendering/static-site-generation#when-should-i-use-static-generation

---

### Incremental Static Regeneration (ISR)

ISR allows pages to be statically generated at build time and revalidated on demand at runtime. You can update existing pages or create new ones without rebuilding the entire app by setting a `revalidate` interval in `getStaticProps`.

See the notes in `src/pages/users/isr/index.tsx` and `src/pages/users/isr/[id].tsx`.

---

### Client-side Rendering (CSR)

In Client-Side Rendering (CSR), the browser downloads a minimal HTML page and the JavaScript needed for the page. The JavaScript is then used to update the DOM and render the page.

In Next.js, client-side rendering can be implemented by:

1. Using React's `useEffect()` hook in your pages instead of `getStaticProps` or `getServerSideProps`.
2. Using a data-fetching library like SWR or TanStack Query (recommended).

See the notes in `src/pages/users/csr/index.tsx` and `src/pages/users/csr/[id].tsx`.

**Note:**

Client-side rendering can impact SEO. Some search engine crawlers might see only the initial empty or loading state of your application. Next.js promotes a hybrid approach, allowing you to use a combination of SSR, SSG, and CSR, depending on the needs of each page.

---

### Server-side Rendering (SSR)

To use Server-Side Rendering for a page, you need to export an async function called `getServerSideProps`. This function will be called by the server on every request.

You should use `getServerSideProps` if you need to render a page that relies on personalized user data or information that can only be known at request time.

See the notes in `src/pages/users/ssr/index.tsx` and `src/pages/users/ssr/[id].tsx`.

---

### There are some questions

- In dynamic routes using SSG, for localization, why all this pages are pre-rendered in the default language only?
- In dynamic routes using ISR, SSR, How can I control displaying 404 page if a path doesn't exists?
- What is the different between client-side rendering and server-side rendering in performance and SEO?
