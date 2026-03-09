import SubpageLayout from '../components/layout/SubpageLayout';
import Link from 'next/link';

export const metadata = {
  title: 'Documentation - EDF Analysis Tool',
  description: 'Technical specs, file formats, and user guide for the EDF Analysis Tool',
};

export default function DocumentationPage() {
  return (
    <SubpageLayout title="Documentation">
      <section className="space-y-8">
        <h2 className="text-xl font-semibold text-[var(--navy)]">Technical Specifications</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Runtime:</strong> Pyodide (Python 3.11 via WebAssembly)</li>
          <li><strong>Libraries:</strong> NumPy, SciPy, matplotlib, scikit-learn, MNE-Python (or pure Python EDF fallback)</li>
          <li><strong>Framework:</strong> Next.js 15, React 19</li>
          <li><strong>Processing:</strong> 100% client-side – no data leaves your browser</li>
        </ul>

        <h2 className="text-xl font-semibold text-[var(--navy)]">Data Workflow</h2>
        <ol className="list-decimal pl-6 space-y-2">
          <li>Load EDF/BDF file (drag-and-drop or file picker)</li>
          <li>File is read as ArrayBuffer in JavaScript and transferred to Python</li>
          <li>Python parses the EDF using MNE or a built-in reader</li>
          <li>User selects channels, time range, and analysis type</li>
          <li>Analysis runs in the browser; results and plots are rendered in the UI</li>
        </ol>

        <h2 className="text-xl font-semibold text-[var(--navy)]">Accepted File Formats</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>EDF</strong> (European Data Format) – standard for EEG data</li>
          <li><strong>BDF</strong> (BioSemi Data Format) – automatically converted to EDF when supported</li>
        </ul>

        <h2 className="text-xl font-semibold text-[var(--navy)]">Processing Functionality</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Power Spectral Density (PSD):</strong> Welch or periodogram method, configurable frequency range</li>
          <li><strong>Signal-to-Noise Ratio (SNR):</strong> Frequency-band analysis</li>
          <li><strong>Raw signal plots:</strong> Time-domain visualization</li>
          <li><strong>Comparison mode:</strong> Overlay PSD traces from multiple channels or recordings</li>
          <li><strong>BDF to EDF conversion:</strong> In-browser format conversion</li>
        </ul>

        <h2 className="text-xl font-semibold text-[var(--navy)]">User Instructions</h2>
        <ol className="list-decimal pl-6 space-y-3">
          <li><strong>Load a file:</strong> Drag and drop an EDF/BDF file onto the upload area, or click to select.</li>
          <li><strong>Wait for Pyodide:</strong> The first load takes ~30–90 seconds. A loading message will indicate progress.</li>
          <li><strong>File loading:</strong> The page automatically reads the channel names, sampling rate and annotations in the file.</li>
          <li><strong>Choose channels:</strong> Select which EEG channels to analyze (only the first 4 will be used in display).</li>
          <li><strong>Set time range:</strong> Optionally restrict analysis to a specific time window.</li>
          <li><strong>Run analysis:</strong> Click &quot;Compute PSD&quot;, &quot;Compute SNR&quot;, or &quot;Plot Raw Signal&quot; to generate results. The generated plots will appear on the right.</li>
          <li><strong>Compare traces:</strong> Use comparison mode to overlay multiple PSD plots, from different files, and advanced customization.</li>
        </ol>

        <p className="text-sm text-gray-500 mt-8">
          <Link href="/" className="text-blue-600 hover:underline">← Back to Analysis</Link>
        </p>
      </section>
    </SubpageLayout>
  );
}
