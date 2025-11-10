// Incremental Static Regeneration (ISR)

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

export async function getStaticPaths() {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users`);
  const users = await response.json();

  const paths = users.map((user: UserType) => ({
    params: { id: user.id.toString() },
  }));

  return { paths, fallback: "blocking" }; // Point 1
}

export async function getStaticProps({ params }: { params: { id: string } }) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/${params.id}`);
  const user = await res.json();

  return { props: { user }, revalidate: 15 }; // Point 2
}
