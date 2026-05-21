import { AuthBootstrap } from "@/components/auth/AuthBootstrap";
import ProtectedShell from "./ProtectedShell";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthBootstrap>
      <ProtectedShell>{children}</ProtectedShell>
    </AuthBootstrap>
  );
}
