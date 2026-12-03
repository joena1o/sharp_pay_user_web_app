import type { Metadata } from "next";
import "./globals.css";
import "@/src/application/styles/auth.css";
import "@/src/application/styles/dashboard.css";
import "@/src/application/styles/transfers.css";
import "@/src/application/styles/add-money.css";
import "@/src/application/styles/cards.css";
import "@/src/features/bills/styles.css";
import "@/src/features/transactions/styles.css";
import "@/src/features/settings/styles.css";
import "@/src/application/styles/responsive.css";

export const metadata: Metadata = {
  title: "SharpPay — Fast, secure payments",
  description: "Send money, pay bills, buy airtime and run your business with SharpPay.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
