import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router";
import { auth } from "@/firebase/firebase";
import { LogIn, AlertCircle } from "lucide-react";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/", { replace: true });
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code ?? "";
      if (code === "auth/user-not-found" || code === "auth/wrong-password" || code === "auth/invalid-credential") {
        setError("Invalid email or password.");
      } else if (code === "auth/too-many-requests") {
        setError("Too many failed attempts. Please wait before trying again.");
      } else {
        setError("Sign-in failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{ backgroundColor: "var(--eh-background)" }}
    >
      <div className="w-full max-w-md">
        {/* Brand */}
        <div className="text-center mb-10">
          <h1 className="text-3xl mb-2" style={{ color: "var(--eh-primary)" }}>
            EmpowerHealth
          </h1>
          <p style={{ color: "var(--warm-500)" }}>Admin Dashboard</p>
        </div>

        <div
          className="p-8 rounded-2xl border"
          style={{ backgroundColor: "white", borderColor: "var(--lavender-200)" }}
        >
          <h2 className="mb-6" style={{ color: "var(--warm-600)" }}>
            Sign in
          </h2>

          {error && (
            <div
              className="flex items-center gap-3 p-4 rounded-xl mb-6"
              style={{ backgroundColor: "#fef2f2", borderColor: "#fca5a5" }}
            >
              <AlertCircle className="w-5 h-5 flex-shrink-0" style={{ color: "#ef4444" }} />
              <p className="text-sm" style={{ color: "#dc2626" }}>
                {error}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm mb-2" style={{ color: "var(--warm-600)" }}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                placeholder="admin@example.com"
                className="w-full px-4 py-3 rounded-xl border outline-none transition-all"
                style={{
                  backgroundColor: "var(--warm-50)",
                  borderColor: "var(--lavender-200)",
                  color: "var(--warm-600)",
                }}
              />
            </div>

            <div>
              <label className="block text-sm mb-2" style={{ color: "var(--warm-600)" }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border outline-none transition-all"
                style={{
                  backgroundColor: "var(--warm-50)",
                  borderColor: "var(--lavender-200)",
                  color: "var(--warm-600)",
                }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl shadow-sm hover:shadow-md transition-all mt-2"
              style={{
                backgroundColor: loading ? "var(--lavender-300)" : "var(--lavender-500)",
                color: "white",
                cursor: loading ? "not-allowed" : "pointer",
              }}
            >
              {loading ? (
                <>
                  <div
                    className="w-4 h-4 rounded-full border-2 border-t-transparent animate-spin"
                    style={{ borderColor: "white", borderTopColor: "transparent" }}
                  />
                  Signing in…
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  Sign in
                </>
              )}
            </button>
          </form>

          <p className="text-xs text-center mt-6" style={{ color: "var(--warm-400)" }}>
            Access is restricted to authorized admin users only.
            <br />
            Contact your system administrator to request access.
          </p>
        </div>
      </div>
    </div>
  );
}
