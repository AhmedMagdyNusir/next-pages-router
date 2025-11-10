// Client-side rendering (CSR)

import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import UserComponent from "@/components/user";
import type { User as UserType } from "@/types/user";

export default function User() {
  const router = useRouter();

  const [user, setUser] = useState<UserType>();

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/${router.query.id}`)
      .then((response) => response.json())
      .then((data) => setUser(data));
  }, [router.query.id]);

  return (
    <div>
      <h1>User {router.query.id} Details</h1>
      {user && <UserComponent user={user} />}
    </div>
  );
}
