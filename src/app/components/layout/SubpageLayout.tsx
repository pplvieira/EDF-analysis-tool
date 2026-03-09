'use client';

import Link from 'next/link';

export default function SubpageLayout({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <header className="bg-[var(--navy)] text-white shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <Link href="/" className="flex items-center space-x-4 hover:opacity-90 transition-opacity">
            <span className="text-2xl font-bold">EDF Analysis Tool</span>
            <span className="text-blue-200 text-sm">← Back to Analysis</span>
          </Link>
        </div>
      </header>
      <main className="container mx-auto px-6 py-12 max-w-3xl">
        <h1 className="text-3xl font-bold text-[var(--dark-text)] mb-8">{title}</h1>
        <div className="max-w-none text-[var(--dark-text-secondary)] space-y-4">
          {children}
        </div>
      </main>
    </div>
  );
}
