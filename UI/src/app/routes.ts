import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Documentation } from "./pages/Documentation";
import { TechnologyOverview } from "./pages/TechnologyOverview";
import { UsersAndRoles } from "./pages/UsersAndRoles";
import { Analytics } from "./pages/Analytics";
import { Reports } from "./pages/Reports";
import { Notifications } from "./pages/Notifications";
import { Login } from "./pages/Login";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Documentation },
      { path: "technology", Component: TechnologyOverview },
      { path: "users-roles", Component: UsersAndRoles },
      { path: "analytics", Component: Analytics },
      { path: "reports", Component: Reports },
      { path: "notifications", Component: Notifications },
    ],
  },
]);
