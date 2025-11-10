// Client-side rendering (CSR)

import { useEffect, useState } from "react";
import UserComponent from "@/components/user";
import type { User as UserType } from "@/types/user";

export default function User() {
  const [user, setUser] = useState<UserType>();

  // This data will be fetched at runtime (after the page is requested).
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/random`)
      .then((response) => response.json())
      .then((data) => setUser(data));
  }, []);

  return (
    <main>
      <h1>User Details</h1>
      {user && <UserComponent user={user} />}
    </main>
  );
}

// The page will be rendered without user details (as the data is fetched at runtime).
// Only the HTML structure and the h1 tag will be rendered.
// This is not good for SEO.
