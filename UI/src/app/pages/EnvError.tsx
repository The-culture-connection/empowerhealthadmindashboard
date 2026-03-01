import { AlertTriangle } from "lucide-react";

export function EnvError({ missing }: { missing: string[] }) {
  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{ backgroundColor: "var(--eh-background)" }}
    >
      <div className="w-full max-w-lg text-center">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
          style={{ backgroundColor: "var(--warning-light)" }}
        >
          <AlertTriangle className="w-8 h-8" style={{ color: "var(--warning)" }} />
        </div>

        <h1 className="text-2xl mb-3" style={{ color: "var(--warm-600)" }}>
          Configuration Error
        </h1>
        <p className="mb-6" style={{ color: "var(--warm-500)" }}>
          The following required environment variables are missing. Create a{" "}
          <code
            className="px-2 py-0.5 rounded text-sm"
            style={{ backgroundColor: "var(--lavender-100)", color: "var(--lavender-600)" }}
          >
            .env.local
          </code>{" "}
          file in the <code
            className="px-2 py-0.5 rounded text-sm"
            style={{ backgroundColor: "var(--lavender-100)", color: "var(--lavender-600)" }}
          >
            UI/
          </code>{" "}
          directory with your Firebase credentials.
        </p>

        <div
          className="p-6 rounded-2xl border text-left"
          style={{ backgroundColor: "white", borderColor: "var(--lavender-200)" }}
        >
          <p className="text-sm mb-3" style={{ color: "var(--warm-600)" }}>
            Missing variables:
          </p>
          <ul className="space-y-2">
            {missing.map((key) => (
              <li key={key}>
                <code
                  className="text-sm px-3 py-1 rounded-lg"
                  style={{ backgroundColor: "var(--lavender-100)", color: "var(--lavender-600)" }}
                >
                  {key}
                </code>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-sm mt-6" style={{ color: "var(--warm-400)" }}>
          See <strong>.env.example</strong> in the UI directory for the full list of required variables.
        </p>
      </div>
    </div>
  );
}
