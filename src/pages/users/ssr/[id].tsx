// Server Side Rendering (SSR)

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

// This gets called on every request and generates the HTML on the server on each request.
export async function getServerSideProps({ params }: { params: { id: string } }) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/${params.id}`);
  const user = await res.json();

  return { props: { user } };
}
