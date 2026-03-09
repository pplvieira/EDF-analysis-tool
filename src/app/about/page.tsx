import SubpageLayout from '../components/layout/SubpageLayout';
import Link from 'next/link';
import { APP_NAME, APP_VERSION, APP_AUTHOR } from '../lib/constants';

export const metadata = {
  title: `About - ${APP_NAME}`,
  description: `About ${APP_NAME}: author, license, and usage information`,
};

export default function AboutPage() {
  return (
    <SubpageLayout title="About">
      <section className="space-y-6">
        <h2 className="text-xl font-semibold text-[var(--navy)]">What is this?</h2>
        <p>
          {APP_NAME} is a browser-based EEG/EDF analysis tool. It runs Python (via Pyodide/WebAssembly) 
          entirely in your browser, allowing you to load EDF/BDF files, visualize signals, and run 
          power spectral density (PSD), SNR, and other analyses without uploading data to any server.
        </p>

        <h2 className="text-xl font-semibold text-[var(--navy)]">Author</h2>
        <p>{APP_AUTHOR}</p>

        <h2 className="text-xl font-semibold text-[var(--navy)]">License & Usage</h2>
        <p>
          This software is provided for research and educational purposes. See the project repository 
          for license details.
        </p>

        <h2 className="text-xl font-semibold text-[var(--navy)]">Disclaimer</h2>
        <p className="text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-4">
          <strong>Research and experimental tool only.</strong> Not a medical device. 
          This tool should not be used for diagnosis or clinical decision-making.
        </p>

        <p className="text-sm text-gray-500 mt-8">
          Version {APP_VERSION} · <Link href="/changelog" className="text-blue-600 hover:underline">Changelog</Link>
        </p>
      </section>
    </SubpageLayout>
  );
}
