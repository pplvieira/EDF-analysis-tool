import SubpageLayout from '../components/layout/SubpageLayout';
import Link from 'next/link';

export const metadata = {
  title: 'Changelog - EDF Analysis Tool',
  description: 'Version history and changes for the EDF Analysis Tool',
};

const changelog = [
  {
    version: '0.2.0 - Beta release',
    date: '2026-03',
    changes: {
      features: [
        'Simplified to Browser Python mode only',
        'About, Documentation, and Changelog subpages',
        'Pyodide environment persists across subpage navigation',
        'Removed SSVEP analysis tool (temporary)',
      ],
      fixes: [],
      other: [],
    },
  },
  {
    version: '0.1.0',
    date: '2025-11',
    changes: {
      features: [
        'Browser-based EDF/BDF analysis with Pyodide',
        'Raw signal visualization',
        'Power Spectral Density (PSD) analysis',
        'Signal-to-Noise Ratio (SNR) calculation',
        'Thet-Beta Ratio analysis',
        'Time-Frequency analysis',
        'FOOOF analysis',
        'Multi-file comparison mode',
      ],
      fixes: [],
      other: [],
    },
  },
];

export default function ChangelogPage() {
  return (
    <SubpageLayout title="Changelog">
      <section className="space-y-8">
        {changelog.map((release) => (
          <div key={release.version} className="border-l-4 border-[var(--navy)] pl-6 space-y-4">
            <div className="flex items-baseline gap-3">
              <h2 className="text-xl font-semibold text-[var(--navy)]">v{release.version}</h2>
              <span className="text-sm text-gray-500">{release.date}</span>
            </div>

            {release.changes.features.length > 0 && (
              <div>
                <h3 className="font-medium text-gray-700 mb-2">Features</h3>
                <ul className="list-disc pl-6 space-y-1">
                  {release.changes.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
            )}

            {release.changes.fixes.length > 0 && (
              <div>
                <h3 className="font-medium text-gray-700 mb-2">Bug fixes</h3>
                <ul className="list-disc pl-6 space-y-1">
                  {release.changes.fixes.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
            )}

            {release.changes.other.length > 0 && (
              <div>
                <h3 className="font-medium text-gray-700 mb-2">Other</h3>
                <ul className="list-disc pl-6 space-y-1">
                  {release.changes.other.map((o, i) => (
                    <li key={i}>{o}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}

        <p className="text-sm text-gray-500 mt-8">
          <Link href="/" className="text-blue-600 hover:underline">← Back to Analysis</Link>
        </p>
      </section>
    </SubpageLayout>
  );
}
