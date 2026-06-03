import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reddit App Redirect Blocker",
  description: "Browser extension that prevents Reddit from forcing mobile app downloads and keeps you on mobile web."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="513edec9-01b5-4fb7-96db-201392d02ce3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
