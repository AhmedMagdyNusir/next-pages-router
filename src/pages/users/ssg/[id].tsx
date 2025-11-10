// Static Site Generation (SSG)

import UserComponent from "@/components/user";
import type { User as UserType } from "@/types/user";

export default function User({ user }: { user: UserType }) {
  return (
    <div>
      <h1>User {user.id} Details</h1>
      <UserComponent user={user} />
    </div>
  );
}

// ----------------------------------------------------

// The following functions get called at build time

export async function getStaticPaths() {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users`);
  const users = await response.json();

  // Get the paths we want to pre-render based on users
  const paths = users.map((user: any) => ({
    params: { id: user.id.toString() },
  }));

  /*
  [
    { params: { id: 1 } },
    { params: { id: 2 } },
    { params: { id: 3 } },
    { params: { id: 4 } },
    { params: { id: 5 } },
    ...
  ]
  */

  // We'll pre-render only these paths at build time.
  // { fallback: false } means other routes should 404.
  return { paths, fallback: false };
}

export async function getStaticProps({ params }: { params: { id: string } }) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/${params.id}`);
  const user = await res.json();

  return { props: { user } };
}

// Like "getStaticProps", in development, "getStaticPaths" will be called on every request. Try to build using > npm run build and see the result in the production environment.
