import { notFound } from "next/navigation";
import { SharpPayApp } from "@/src/application";
import { resolveRoute } from "@/src/application/routes";

export function generateStaticParams() {
  return [
    "login",
    "register",
    "verify-email",
    "forgot-password",
    "reset-password",
    "login-success",
    "dashboard",
    "dashboard/transfers",
    "dashboard/add-money",
    "dashboard/cards",
    "dashboard/bills",
    "dashboard/transactions",
    "dashboard/settings",
    "dashboard/help",
  ].map((path) => ({ route: path.split("/") }));
}

export default async function RoutedPage({ params }: { params: Promise<{ route: string[] }> }) {
  const resolved = resolveRoute((await params).route);
  if (!resolved) notFound();

  return <SharpPayApp initialScreen={resolved.screen} initialSection={resolved.section} />;
}
