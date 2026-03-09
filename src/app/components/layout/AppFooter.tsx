'use client';

import Link from 'next/link';
import { APP_NAME, APP_VERSION, APP_AUTHOR } from '../../lib/constants';

export default function AppFooter() {
  return (
    <footer className="w-full border-t border-gray-200 bg-white/50 mt-12 py-8 px-6">
      <div className="container mx-auto max-w-4xl space-y-4">
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          <Link href="/about" className="text-[var(--navy)] hover:text-[var(--gold)] transition-colors">
            About
          </Link>
          <Link href="/documentation" className="text-[var(--navy)] hover:text-[var(--gold)] transition-colors">
            Documentation
          </Link>
          <Link href="/changelog" className="text-[var(--navy)] hover:text-[var(--gold)] transition-colors">
            Changelog
          </Link>
        </nav>
        <p className="text-center text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-sm max-w-2xl mx-auto">
          {APP_NAME} – Research and experimental tool only. Not a medical device and should not be used for diagnosis or clinical decision-making.
        </p>
        <p className="text-center text-gray-500 text-sm">
          {APP_AUTHOR} ·{' '}
          <Link href="/changelog" className="text-[var(--navy)] hover:underline font-medium">
            v{APP_VERSION}
          </Link>
        </p>
      </div>
    </footer>
  );
}
