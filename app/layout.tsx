import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "TaskFlow - Plan your day. Finish what matters.",
    template: "%s | TaskFlow",
  },
  description:
    "TaskFlow keeps every task, deadline and priority in one calm place. A board, a calendar and private accounts.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}