import { redirect } from "next/navigation";
import { hasPosPermission } from "@/lib/posRoles";
import PosProvider from "./PosProvider";
import PosNavbar from "./_components/PosNavbar";
import PosSidebar from "./_components/PosSidebar";

// TODO: apne src/lib/auth.ts ka asli function yahan lagao (jo user + role return kare)
async function getCurrentUser(): Promise<{ id: string; role: string } | null> {
  return { id: "1", role: "admin" }; // temporary, sirf testing ke liye
}

export default async function PosLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();

  if (!user) redirect("/login");
  if (!hasPosPermission(user.role, "pos:view")) redirect("/");

  return (
    <PosProvider>
      <div className="flex h-screen flex-col bg-gray-50">
        <PosNavbar userRole={user.role} />
        <div className="flex min-h-0 flex-1">
          <PosSidebar userRole={user.role} />
          <main className="flex-1 overflow-y-auto p-4">{children}</main>
        </div>
      </div>
    </PosProvider>
  );
}
