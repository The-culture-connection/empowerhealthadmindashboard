import { ReactNode } from "react";
import { Navigate } from "react-router";
import { useAuth, AdminRole } from "./AuthContext";
import { Shield } from "lucide-react";

interface RoleRouteProps {
  /** Roles that are allowed to access this route. Empty = any authenticated user. */
  allowedRoles?: AdminRole[];
  children: ReactNode;
}

export function RoleRoute({ allowedRoles = [], children }: RoleRouteProps) {
  const { user, loading, roleLoading } = useAuth();

  if (loading || roleLoading) {
    return (
      <div
        className="flex items-center justify-center min-h-screen"
        style={{ backgroundColor: "var(--eh-background)" }}
      >
        <div className="text-center">
          <div
            className="w-10 h-10 rounded-full border-4 border-t-transparent animate-spin mx-auto mb-4"
            style={{ borderColor: "var(--lavender-300)", borderTopColor: "transparent" }}
          />
          <p style={{ color: "var(--warm-500)" }}>Loading…</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return (
      <div
        className="flex items-center justify-center min-h-screen"
        style={{ backgroundColor: "var(--eh-background)" }}
      >
        <div
          className="text-center p-10 rounded-2xl border max-w-md"
          style={{ backgroundColor: "white", borderColor: "var(--lavender-200)" }}
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: "var(--lavender-100)" }}
          >
            <Shield className="w-8 h-8" style={{ color: "var(--lavender-500)" }} />
          </div>
          <h2 className="mb-3" style={{ color: "var(--warm-600)" }}>
            Access Restricted
          </h2>
          <p style={{ color: "var(--warm-500)" }}>
            Your role (<strong>{user.role ?? "no role assigned"}</strong>) does not have permission to view this page.
            Contact an Admin to request access.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
