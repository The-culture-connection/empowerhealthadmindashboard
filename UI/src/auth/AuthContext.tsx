import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { User, onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, firestore } from "@/firebase/firebase";

export type AdminRole = "admin" | "research_partner" | "community_manager" | null;

export interface AdminUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  role: AdminRole;
  /** Raw Firestore role doc data */
  roleData: Record<string, unknown> | null;
}

interface AuthContextValue {
  user: AdminUser | null;
  firebaseUser: User | null;
  loading: boolean;
  /** True while the role lookup is still in progress after auth resolves */
  roleLoading: boolean;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  firebaseUser: null,
  loading: true,
  roleLoading: true,
  logout: async () => {},
});

async function resolveRole(
  uid: string
): Promise<{ role: AdminRole; roleData: Record<string, unknown> | null }> {
  // Check ADMIN collection first
  const adminSnap = await getDoc(doc(firestore, "ADMIN", uid));
  if (adminSnap.exists()) {
    return { role: "admin", roleData: adminSnap.data() as Record<string, unknown> };
  }

  // Then RESEARCH_PARTNERS
  const rpSnap = await getDoc(doc(firestore, "RESEARCH_PARTNERS", uid));
  if (rpSnap.exists()) {
    return { role: "research_partner", roleData: rpSnap.data() as Record<string, unknown> };
  }

  // Then COMMUNITY_MANAGERS
  const cmSnap = await getDoc(doc(firestore, "COMMUNITY_MANAGERS", uid));
  if (cmSnap.exists()) {
    return { role: "community_manager", roleData: cmSnap.data() as Record<string, unknown> };
  }

  return { role: null, roleData: null };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [roleLoading, setRoleLoading] = useState(true);

  useEffect(() => {
    let requestCounter = 0;

    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      const currentRequest = ++requestCounter;
      setFirebaseUser(fbUser);

      if (!fbUser) {
        setUser(null);
        setLoading(false);
        setRoleLoading(false);
        return;
      }

      setLoading(false);
      setRoleLoading(true);

      try {
        const { role, roleData } = await resolveRole(fbUser.uid);
        if (currentRequest !== requestCounter) return;
        setUser({
          uid: fbUser.uid,
          email: fbUser.email,
          displayName: fbUser.displayName,
          role,
          roleData,
        });
      } catch (err) {
        if (currentRequest !== requestCounter) return;
        console.error("[AuthContext] role resolution failed:", err);
        setUser({
          uid: fbUser.uid,
          email: fbUser.email,
          displayName: fbUser.displayName,
          role: null,
          roleData: null,
        });
      } finally {
        if (currentRequest === requestCounter) {
          setRoleLoading(false);
        }
      }
    });

    return unsub;
  }, []);

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, firebaseUser, loading, roleLoading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

/** Convenience: returns true if the user has at least one of the given roles */
export function useHasRole(...roles: AdminRole[]): boolean {
  const { user } = useAuth();
  if (!user) return false;
  return roles.includes(user.role);
}
