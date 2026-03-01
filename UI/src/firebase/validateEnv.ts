/**
 * Validates that all required Firebase environment variables exist.
 * Called once at app startup before Firebase initializes.
 * Throws with a descriptive message if any are missing so the app
 * can display an admin-friendly error screen instead of crashing silently.
 */

const REQUIRED = [
  "VITE_FIREBASE_API_KEY",
  "VITE_FIREBASE_AUTH_DOMAIN",
  "VITE_FIREBASE_PROJECT_ID",
  "VITE_FIREBASE_STORAGE_BUCKET",
  "VITE_FIREBASE_MESSAGING_SENDER_ID",
  "VITE_FIREBASE_APP_ID",
] as const;

export type EnvError = { missing: string[] };

export function validateFirebaseEnv(): EnvError | null {
  const missing = REQUIRED.filter(
    (key) => !import.meta.env[key] || import.meta.env[key] === ""
  );
  if (missing.length > 0) {
    return { missing };
  }
  return null;
}
