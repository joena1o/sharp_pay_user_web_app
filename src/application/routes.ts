export type Screen =
  | "welcome"
  | "login"
  | "register"
  | "verify"
  | "forgot"
  | "reset"
  | "success"
  | "dashboard";

export type DashboardSection =
  | "Home"
  | "Transfers"
  | "Add Money"
  | "Cards"
  | "Bills Payment"
  | "Transactions"
  | "Settings"
  | "Help & Support";

export const screenPaths: Record<Screen, string> = {
  welcome: "/",
  login: "/login",
  register: "/register",
  verify: "/verify-email",
  forgot: "/forgot-password",
  reset: "/reset-password",
  success: "/login-success",
  dashboard: "/dashboard",
};

export const sectionPaths: Record<DashboardSection, string> = {
  Home: "/dashboard",
  Transfers: "/dashboard/transfers",
  "Add Money": "/dashboard/add-money",
  Cards: "/dashboard/cards",
  "Bills Payment": "/dashboard/bills",
  Transactions: "/dashboard/transactions",
  Settings: "/dashboard/settings",
  "Help & Support": "/dashboard/help",
};

const publicRoutes: Record<string, Screen> = {
  login: "login",
  register: "register",
  "verify-email": "verify",
  "forgot-password": "forgot",
  "reset-password": "reset",
  "login-success": "success",
};

const dashboardRoutes: Record<string, DashboardSection> = {
  transfers: "Transfers",
  "add-money": "Add Money",
  cards: "Cards",
  bills: "Bills Payment",
  transactions: "Transactions",
  settings: "Settings",
  help: "Help & Support",
};

export function resolveRoute(parts: string[]) {
  if (parts.length === 1 && publicRoutes[parts[0]]) {
    return { screen: publicRoutes[parts[0]], section: "Home" as DashboardSection };
  }

  if (parts[0] === "dashboard") {
    const section = parts.length === 1 ? "Home" : dashboardRoutes[parts[1]];
    if (section && parts.length <= 2) return { screen: "dashboard" as Screen, section };
  }

  return null;
}
