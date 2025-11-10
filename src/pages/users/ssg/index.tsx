// Static Site Generation (SSG)

import UserComponent from "@/components/user";
import type { User as UserType } from "@/types/user";

export default function User({ user }: { user: UserType }) {
  return (
    <main>
      <h1>User Details</h1>
      <UserComponent user={user} />
    </main>
  );
}

// This data will be fetched at build time (eg. npm run build) and this page will be pre-rendered as static HTML.
export async function getStaticProps() {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/random`);
  const randomUser = await response.json();

  return {
    props: { user: randomUser },
  };
}

// A static user page will be generated.
// This is good for SEO
// But the data may be outdated.

// In development, "getStaticProps" will be called on every request. Try to build using > npm run build and see the result in the production environment.
