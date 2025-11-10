// Incremental Static Regeneration (ISR)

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

// If the data may change frequently,
// You can use "getStaticProps" with revalidate to regenerate the page after a certain period.
// This called Incremental Static Regeneration (ISR).
export async function getStaticProps() {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/random`);
  const randomUser = await response.json();

  return {
    props: { user: randomUser },
    revalidate: 15, // Here is the point.
    // Next.js will attempt to re-generate the page on the server every 15 seconds in the background, if there is a request for this page.
    // This ensures the data is kept relatively up-to-date while still taking advantage of static site performance.
  };
}

// In development, "getStaticProps" will be called on every request. Try to build using > npm run build and see the result in the production environment.
