import type { Metadata } from "next";
import "./globals.css";
import { config } from "./config";
import Link from "next/link";

export const metadata: Metadata = {
  title: `${config.COMPANY_NAME} License Manager`,
  description: "Manage software licenses and reminders",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen">
          <header className="header">
            <Link href="/">
              <h1>{config.COMPANY_NAME}</h1>
            </Link>
            <nav>
              <Link href="/licenses" className="btn btn-secondary">
                Licenses
              </Link>
              <Link href="/licenses/new" className="btn btn-primary">
                New License
              </Link>
            </nav>
          </header>
          <main className="container">{children}</main>
        </div>
      </body>
    </html>
  );
}
