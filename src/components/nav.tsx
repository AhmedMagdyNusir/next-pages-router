import Link from "next/link";

export default function Nav() {
  return (
    <>
      <nav style={{ background: "#eee", padding: "10px", marginTop: "10px", display: "flex", gap: "15px" }}>
        <Link href="/">Home</Link>
        <Link href="/privacy-policy">Privacy Policy</Link>
        <Link href="/terms-and-conditions">Terms and Conditions</Link>
        <Link href="/users">Users</Link>
        <Link href="/users/1">User [id]</Link>
      </nav>
      <nav style={{ background: "#eee", padding: "10px", marginTop: "10px", display: "flex", gap: "15px" }}>
        <Link href="/users/ssg">Users SSG</Link>
        <Link href="/users/ssg/1">Users SSG [id]</Link>
        <Link href="/users/isr">Users ISR</Link>
        <Link href="/users/isr/1">Users ISR [id]</Link>
        <Link href="/users/csr">Users CSR</Link>
        <Link href="/users/csr/1">Users CSR [id]</Link>
        <Link href="/users/ssr">Users SSR</Link>
        <Link href="/users/ssr/1">Users SSR [id]</Link>
      </nav>
      <nav style={{ background: "#eee", padding: "10px", marginTop: "10px", display: "flex", gap: "15px" }}>
        <Link href="/api/products">Products (API)</Link>
        <Link href="/api/products/1">Product [id] (API)</Link>
      </nav>
    </>
  );
}
