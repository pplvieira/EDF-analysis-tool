import type { Metadata } from "next";
import "./styles/globals.css";
import { PyodideProvider } from "./context/PyodideContext";

export const metadata: Metadata = {
  title: "EDF Analysis Tool",
  description: "Advanced EEG data collection, analysis, and visualization platform for research and experiments",
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans">
        <PyodideProvider>{children}</PyodideProvider>
      </body>
    </html>
  );
}