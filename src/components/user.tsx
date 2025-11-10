import type { User } from "@/types/user";

export default function User({ user }: { user: User }) {
  return (
    <div style={{ padding: "10px 20px", margin: "10px", backgroundColor: "#f9f9f9" }}>
      <p>ID: {user.id}</p>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
    </div>
  );
}
