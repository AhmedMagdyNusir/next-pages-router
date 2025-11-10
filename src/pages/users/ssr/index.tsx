// Server-side rendering (SSR)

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

// This gets called on every request and generates the HTML on the server on each request.
export async function getServerSideProps() {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/random`);
  const randomUser = await response.json();

  return {
    props: { user: randomUser },
  };
}
