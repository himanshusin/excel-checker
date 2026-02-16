
"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/ui/header";
import { Steps } from "@/components/ui/steps";
import { StepTaskType } from "@/components/step-task-type";
import { StepUpload } from "@/components/step-upload";
import { StepRules } from "@/components/step-rules";
import { StepPreview } from "@/components/step-preview";
import { StepResults } from "@/components/step-results";
import { useStore } from "@/lib/store";
import { FileSpreadsheet, Search, CheckCircle2, AlertTriangle } from "lucide-react";
import { ParseResult } from "@/lib/excel";
import { cn } from "@/lib/utils";
import { runChecks } from "@/lib/engine";

export default function Home() {
  const { currentStep, setStep, addFile, files, removeFile, selectedRules } = useStore();
  const [fileCount, setFileCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setFileCount(Object.keys(files).length);
  }, [files]);

  const handleUploadComplete = (result: ParseResult) => {
    addFile(result);
  };

  const handleProceedToPreview = () => {
    // Validate Columns before going to Step 4 (Preview)
    // This runs the engine with selected rules. If enrichment is selected, it checks for required columns.
    const results = runChecks(files, selectedRules);
    if (results.error) {
      setError(results.error);
      return;
    }
    setStep(4);
  };

  return (
    <main>
      <Header />
      <Steps currentStep={currentStep} />

      {/* Step 1: Select Task */}
      {currentStep === 1 && <StepTaskType />}

      {/* Step 2: Rules (Now before upload) */}
      {currentStep === 2 && (
        <StepRules />
      )}

      {/* Step 3: Upload */}
      {currentStep === 3 && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-[var(--surface)] border border-border rounded-xl p-6 mb-5 hover:border-[var(--border-hover)] transition-colors">
            <div className="flex items-center gap-2 mb-4 text-[15px] font-semibold">
              <FileSpreadsheet className="w-5 h-5 text-accent" />
              Upload Excel Files
            </div>

            <StepUpload onUploadComplete={handleUploadComplete} />

            {/* File Chips */}
            {fileCount > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {Object.values(files).map((file) => (
                  <div
                    key={file.fileName}
                    className="flex items-center gap-2 px-3.5 py-2 bg-[var(--surface2)] border border-border rounded-lg text-[13px]"
                  >
                    <span>📄 {file.fileName}</span>
                    <button
                      onClick={() => removeFile(file.fileName)}
                      className="text-[var(--red)] opacity-70 hover:opacity-100"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Auto-Inspected Structure (Preview) */}
          {fileCount > 0 && (
            <div className="bg-[var(--surface)] border border-border rounded-xl p-6 mb-5 animate-in slide-in-from-bottom-2">
              <div className="flex items-center gap-2 mb-4 text-[15px] font-semibold">
                <Search className="w-5 h-5 text-accent" />
                Auto-Inspected Structure
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {Object.values(files).map(file =>
                  file.sheets.map(sheet => (
                    <div key={`${file.fileName}-${sheet.name}`} className="bg-[var(--surface2)] border border-border rounded-lg p-3.5 text-sm">
                      <div className="font-semibold text-[var(--cyan)] mb-1.5">
                        {file.fileName} → {sheet.name}
                      </div>
                      <div className="text-[var(--text-dim)] text-xs mb-1.5">
                        {sheet.rows.length} rows · {sheet.headers.length} columns
                      </div>
                      <div className="text-[var(--text-muted)] text-[11px] font-mono leading-relaxed truncate">
                        {sheet.headers.slice(0, 8).join(', ')}
                        {sheet.headers.length > 8 && ` ...+${sheet.headers.length - 8} more`}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setStep(2)}
              className="px-6 py-2.5 bg-[var(--surface2)] border border-border rounded-xl text-sm font-semibold hover:border-[var(--border-hover)] transition-all"
            >
              ← Back
            </button>
            <button
              // Trigger Validation and Go to Step 4 (Preview)
              onClick={handleProceedToPreview}
              disabled={fileCount === 0}
              className="px-6 py-2.5 bg-accent text-white rounded-xl text-sm font-semibold hover:bg-[var(--accent-dim)] disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transition-all flex items-center gap-2"
            >
              Next: Preview →
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Preview */}
      {currentStep === 4 && <StepPreview />}

      {/* Step 5: Results */}
      {currentStep === 5 && <StepResults />}

      {/* Error Modal */}
      {error && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl shadow-2xl max-w-md w-full p-6 mx-4 animate-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3 text-[var(--red)] mb-4">
              <div className="w-10 h-10 rounded-full bg-[var(--red-dim)] flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold">Validation Error</h3>
            </div>

            <p className="text-[var(--text)] text-sm leading-relaxed mb-6">
              {error}
            </p>

            <div className="flex justify-end">
              <button
                onClick={() => setError(null)}
                className="px-6 py-2.5 bg-[var(--surface2)] hover:bg-[var(--surface3)] text-[var(--text)] rounded-xl text-sm font-semibold transition-colors"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
