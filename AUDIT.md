# EDF Analysis Tool – Comprehensive Audit Report

**Audit Date:** March 9, 2025  
**Project:** Node-based web app using Python-Pyodide-WebAssembly for browser-based EDF file reading, visualization, manipulation and analysis.

---

## 1. Executive Summary

The EDF analysis tool is a Next.js 15 + React 19 application that provides browser-based EEG/EDF analysis via Pyodide (WebAssembly). The architecture separates **Browser Python** (Pyodide, client-side) from an optional **FastAPI backend** and legacy **Vercel serverless** paths.

### Key Findings

| Area                 | Status  | Summary                                                                                         |
|----------------------|---------|-------------------------------------------------------------------------------------------------|
| **Architecture**     | Good    | Clear separation of modes, Pyodide for browser-based processing                                 |
| **Code Quality**     | Mixed   | Good modular structure, but dead code and duplicated logic exist                                |
| **Working Features** | Partial | Browser Python and SSVEP Tool functional; EDF Viewer and Developer modes disabled               |
| **API Routes**       | At Risk | `/api/upload` and `/api/analyze` use Python serverless; may not work on standard Next.js/Vercel |
| **Testing**          | Minimal | Test utilities exist; no component or integration tests                                         |

### Primary Recommendations

1. Remove or enable disabled modes (EDF Viewer, Developer) with clear intent.
2. Clean up unused code (ComprehensiveEDFDashboard, useComparisonMode, edfService, pyodideService, lib/errors).
3. Add missing logo asset (`/assets/optoceutics_logo.jpeg`) or fix image path.
4. Clarify API strategy: either configure Vercel Python functions correctly or deprecate VercelEDFUpload/VercelEDFAnalysis.
5. Add at least basic integration tests before public deployment.

---

## 2. Code Structure & Architecture Findings

### 2.1 What’s Done Well

| Aspect | Detail |
|--------|--------|
| **Framework** | Next.js 15 App Router, React 19, TypeScript |
| **Styling** | Tailwind CSS, documented design system (docs/DESIGN_SYSTEM.md), brand variables |
| **Custom Hooks** | Separation of concerns: `usePyodide`, `useEDFFile`, `useMultiFileManager`, `useAnalysis`, `useAnnotations`, `useChannelManager`, `useTimeFrame` |
| **Types** | Dedicated type modules: `edf`, `edfProcessor`, `analysis`, `pyodide` |
| **Services** | `reportService`, `pdfExporter` for report generation |
| **EDF Processing** | Pyodide + NumPy, SciPy, scikit-learn, pure Python EDF reader fallback |
| **Validation** | `validate-build.js` for pre-deploy checks (TypeScript, build) |

### 2.2 Areas Needing Attention

| Issue | Severity | Description |
|-------|----------|-------------|
| **API route format** | High | `src/app/api/` contains `analyze.py` and `upload.py`. Next.js App Router expects `route.ts`/`route.js`. These Python files may not run as API routes in standard Next.js deployments. |
| **Developer tabs mismatch** | Medium | `DeveloperTabs` has 7 items; `content` array has 6. Tab index 6 causes `content[6]` to be `undefined`. Developer mode is disabled, so impact is low. |
| **Large components** | Medium | `PyodideEDFProcessor.tsx` (~3.3k lines) and `SSVEPAnalysisTool.tsx` (~2.7k lines) could be split for maintainability. |
| **Type safety** | Low | `@ts-nocheck` in `EDFViewerTool.tsx` and `SSVEPAnalysisTool.tsx` bypasses TypeScript. |
| **Missing asset** | Medium | Page references `/assets/optoceutics_logo.jpeg` but no `public/assets/` directory found; likely 404. |

### 2.3 Architectural Patterns

- **Modes:** Single-page app with mode toggle: `browser`, `ssvep`, `experiment`, `edf-viewer`, `developer`
- **Data flow (Browser mode):** `FileUpload` → `useMultiFileManager` → `usePyodide` → `useAnalysis` → `ResultsDisplay`
- **Experiment flow:** IndexedDB via `experimentDB` for experiment results; QuestionnaireSystem loads JSON from `/public/questionnaires/`
- **Backend:** Optional FastAPI on port 8000; `ComprehensiveEDFDashboard` uses `http://localhost:8000`

---

## 3. Unused Code Inventory

### 3.1 Unused Imports / Components

| Item | Location | Notes |
|------|----------|-------|
| `ComprehensiveEDFDashboard` | `page.tsx` | Imported but never rendered. Only reachable via Developer mode (disabled). |
| `useComparisonMode` | `src/app/hooks/useComparisonMode.ts` | Never imported; comparison logic is inline in PyodideEDFProcessor. |

### 3.2 Orphaned Services

| Service | Location | Used By |
|---------|----------|---------|
| `edfService` | `src/app/services/edfService.ts` | None |
| `pyodideService` | `src/app/services/pyodideService.ts` | None |

`usePyodide` and `useEDFFile` implement similar logic directly, so these services are redundant.

### 3.3 Orphaned Utilities / Types

| Item | Location | Notes |
|------|----------|-------|
| `lib/errors.ts` | `src/app/lib/errors.ts` | EDFProcessingError, PyodideError, AnalysisError, handleError, getUserFriendlyMessage – never imported. |
| `pythonSetup.ts` | `src/app/utils/pythonSetup.ts` | `PYTHON_ENVIRONMENT_SETUP` exported but not imported; usePyodide has its own Python setup. |

### 3.4 Unused Dependencies (package.json)

| Dependency | Used By | Notes |
|------------|---------|-------|
| `recharts` | None | Not referenced in `src/`. |
| `axios` | `ComprehensiveEDFDashboard` only | Unused since that component is not rendered. |
| `plotly.js` / `react-plotly.js` | `ComprehensiveEDFDashboard` | Same situation. |

### 3.5 Orphaned UI Components

| Component | Location | Notes |
|-----------|----------|-------|
| `useToast` / `ToastProvider` | `src/app/hooks/useToast.tsx` | Not imported; layout does not wrap app with ToastProvider. |
| `Card`, `Button`, `ErrorBoundary`, `LoadingSpinner` | `src/app/components/common/` | Not imported in main flows; may be used by disabled components. |

---

## 4. Frontend Feature Matrix

### 4.1 Header Mode Toggle Buttons

| Button | Status | Notes |
|--------|--------|-------|
| **EDF Viewer** | Disabled | `disabled` + `line-through opacity-50`. UI cannot switch to it. |
| **Browser Python** | Functional | Pyodide-based EDF processing, multi-file, SSVEP, reports. |
| **SSVEP Tool** | Functional | Upload EDF + CSV, pairing, sync, analysis. |
| **Developer** | Disabled | `disabled` + `line-through opacity-50`. |
| **Experiment** | Functional | P300, 40Hz audio, questionnaires, results tab. |

### 4.2 Browser Python Mode (PyodideEDFProcessor)

| Element | Status | Notes |
|---------|--------|-------|
| File upload (drag & drop) | Functional | Single and multi-file. |
| Multi-file list | Functional | Switch, nickname, remove files. |
| Metadata display | Functional | Channels, duration, sampling rate. |
| Channel selector / rename | Functional | |
| Time frame selector | Functional | |
| Annotation panel | Functional | |
| Analysis controls | Functional | PSD, SNR, raw signal, SSVEP params. |
| Run SSVEP Analysis | Functional | |
| Run PSD / Raw / SNR | Functional | |
| Results display | Functional | Plots, tables. |
| Comparison mode | Functional | Add traces, generate comparison plots, save/delete. |
| Plot selection panel | Functional | Select plots for reports. |
| Report generation (PDF / DOCX) | Functional | |
| BDF to EDF conversion | Functional | |

### 4.3 SSVEP Tool Mode

| Step / Element | Status | Notes |
|----------------|--------|-------|
| Upload EDF | Functional | Drag & drop. |
| Upload CSV | Functional | Annotations. |
| Pairing EDF + CSV | Functional | |
| Sync / manual adjust | Functional | |
| Analysis | Functional | PSD, SNR, visualizations. |
| Results | Functional | Plots, summaries. |
| Summary plots (heatmap, etc.) | Functional | Configurable. |

### 4.4 Experiment Mode

| Tab | Status | Notes |
|-----|--------|-------|
| Welcome | Placeholder | Text only. |
| Calibration | Placeholder | Text only. |
| Task 1: Memory | Placeholder | Text only. |
| Task 2: Attention | Placeholder | Text only. |
| Task 3: Response | Placeholder | Text only. |
| Results | Functional | Shows saved experiments, CSV export. |
| New Experiment | Functional | Launches P300 or 40Hz audio. |
| New Questionnaire | Functional | AD8, IQCODE-16. |
| P300 Experiment | Functional | Overlay, completion/cancel. |
| Auditory 40Hz | Functional | Overlay, completion/cancel. |
| Questionnaire System | Functional | JSON-based, scoring, storage. |
| Begin Session / Continue | Placeholder | No navigation logic. |
| Pause | Placeholder | No behavior. |

### 4.5 Developer Mode (Disabled)

| Tab | Status | Notes |
|-----|--------|-------|
| Data Collection | Placeholder | Feature list, “coming soon”. |
| Signal Processing | Partial | VercelEDFUpload + VercelEDFAnalysis; depends on `/api/upload` and `/api/analyze`. |
| Analysis Tools | Partial | Same components. |
| Local Backend | Placeholder | Tab/content mismatch (tab 3 shows “Visualization Center”). |
| Visualization | Placeholder | Tab/content mismatch. |
| Export/API | Placeholder | Tab/content mismatch. |
| System Config | Bug | `content[6]` is `undefined`. |

Developer mode is disabled, so none of this is reachable in the current UI.

### 4.6 EDF Viewer Mode (Disabled)

`EDFViewerTool` exists and implements Pyodide-based EDF viewing, PDF/PSD generation, but the mode button is disabled, so it is unreachable.

---

## 5. Hidden / Blocked Features

### 5.1 Hidden (Not Reachable in UI)

| Feature | Component | Reason |
|---------|-----------|--------|
| EDF Viewer | `EDFViewerTool` | Mode button disabled. |
| Developer Dashboard | `DeveloperTabContent`, `VercelEDFUpload`, `VercelEDFAnalysis`, `ComprehensiveEDFDashboard` | Mode button disabled. |
| ComprehensiveEDFDashboard | Uses FastAPI backend | Never rendered; Developer mode disabled. |
| useComparisonMode | Hook | Created but never integrated. |
| lib/errors | Error utilities | Never imported. |

### 5.2 Blocked / Incomplete

| Feature | Issue |
|---------|-------|
| VercelEDFUpload / VercelEDFAnalysis | Call `/api/upload` and `/api/analyze`; Python API routes may not work in standard Next.js deployment. |
| Logo image | `/assets/optoceutics_logo.jpeg` likely 404 (no `public/assets/`). |
| Experiment tab navigation | “Begin Session” / “Continue” / “Pause” have no navigation or pause logic. |
| Developer tab content | Tab labels vs content indices mismatch; tab 6 would render `undefined`. |

### 5.3 Public Assets

| Asset | Path | Purpose |
|-------|------|---------|
| Python scripts | `public/BDF_to_EDF.py`, `fooof_analysis.py`, `comparison_psd.py`, `ssvep_analysis.py` | May be loaded by Pyodide or backend. |
| resutil | `public/python-packages/resutil_oc.py` | Python package. |
| Questionnaires | `public/questionnaires/AD8.json`, `IQCODE-16.json` | Loaded by QuestionnaireSystem. |
| Test data | `public/test_ssvep_annotations.csv` | Test/demo. |

---

## 6. Recommendations for Public Deployment

### 6.1 Critical

1. **Logo asset** – Add `public/assets/optoceutics_logo.jpeg` or change image path to an existing asset.
2. **Mode visibility** – Either remove disabled modes from the toggle or enable them with clear status (alpha/beta).
3. **API routes** – Decide:
   - If using Vercel Python: configure and test `/api/upload` and `/api/analyze`.
   - If not: remove or hide VercelEDFUpload / VercelEDFAnalysis and related API expectations.

### 6.2 High Priority

4. **Dead code cleanup** – Remove or refactor:  
   `ComprehensiveEDFDashboard`, `useComparisonMode`, `edfService`, `pyodideService`, `lib/errors`, `pythonSetup` (if unused).
5. **Dependencies** – Remove `recharts` if unused; consider removing `axios` and `react-plotly.js` if ComprehensiveEDFDashboard is removed.
6. **Developer tabs** – Align `DeveloperTabs` with `content` (or reduce tabs) to avoid `content[6]` undefined.
7. **Type safety** – Remove `@ts-nocheck` from `EDFViewerTool` and `SSVEPAnalysisTool` and fix types.

### 6.3 Medium Priority

8. **Tests** – Add basic integration tests for Browser Python and SSVEP flows.
9. **Component size** – Split `PyodideEDFProcessor` and `SSVEPAnalysisTool` into smaller components.
10. **Error handling** – Integrate `lib/errors.ts` or remove it; ensure user-facing errors are consistent.
11. **Experiment UX** – Implement proper “Begin Session” / “Continue” navigation and “Pause” behavior.

### 6.4 Lower Priority

12. **Toast system** – Use `useToast` / `ToastProvider` for feedback or remove.
13. **Common components** – Standardize use of `Card`, `Button`, `ErrorBoundary`, `LoadingSpinner` or document why they are unused.
14. **Documentation** – Add a short deployment guide covering Browser vs backend modes, environment variables, and API requirements.

---

## Appendix A: File Inventory Summary

### Source Files by Category

| Category | Count | Examples |
|----------|-------|----------|
| Components | 22 | PyodideEDFProcessor, SSVEPAnalysisTool, EDFViewerTool, etc. |
| Hooks | 9 | usePyodide, useAnalysis, useEDFFile, useMultiFileManager, etc. |
| Services | 5 | reportService, pdfExporter, edfService, pyodideService |
| Types | 4 | edf, edfProcessor, analysis, pyodide |
| Utils | 3 | edfUtils, experimentDatabase, pythonSetup |
| Lib | 1 | errors.ts |

### Backend

| Path | Description |
|------|-------------|
| `backend/main.py` | FastAPI server (port 8000), upload, analyze, SSVEP |
| `src/app/api/analyze.py` | Python serverless (Vercel-style) |
| `src/app/api/upload.py` | Python serverless (Vercel-style) |

---

*End of Audit Report*
