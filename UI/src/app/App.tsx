import { RouterProvider } from "react-router";
import { router } from "./routes";
import "../styles/empowerhealth.css";
import { AuthProvider } from "@/auth/AuthContext";
import { validateFirebaseEnv } from "@/firebase/validateEnv";
import { EnvError } from "./pages/EnvError";

const envError = validateFirebaseEnv();

export default function App() {
  if (envError) {
    return <EnvError missing={envError.missing} />;
  }

  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
