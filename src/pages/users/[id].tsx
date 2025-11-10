import Head from "next/head";
import { useRouter } from "next/router";

export default function User() {
  const router = useRouter();
  const { id } = router.query;

  return (
    <>
      <Head>
        <title>User</title>
        <meta name="description" content="This is the user page." />
      </Head>

      <main>
        <h1>User {id}</h1>
        <p>This is the user {id} page.</p>
      </main>
    </>
  );
}
