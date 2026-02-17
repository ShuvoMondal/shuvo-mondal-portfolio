import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";

import "../index.css";
import Providers from "@/components/providers";

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SHUVO_MONDAL // BACKEND_ENGINEER // TERMINAL",
  description:
    "Senior Backend Engineer specializing in distributed systems, team mentorship, and collaborative engineering. Building resilient architectures at scale.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="dark" lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${ibmPlexMono.variable} bg-terminal-bg font-mono text-terminal-primary antialiased selection:bg-terminal-primary selection:text-terminal-bg`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
