import { redirect } from "next/navigation";
import { auth } from "@/auth";

export default async function AdminPage() {
  const session = await auth();
  if (!session || session.user?.role !== "admin") {
    redirect("/");
  }
  return (
    <div>
      <h1>Admin Page</h1>
      <p>Only admins can see this.</p>
    </div>
  );
}
