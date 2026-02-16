import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileSpreadsheet, X, Loader2 } from 'lucide-react';
import { parseExcel, ParseResult } from '@/lib/excel';
import { cn } from '@/lib/utils';

interface StepUploadProps {
    onUploadComplete: (data: ParseResult) => void;
}

export function StepUpload({ onUploadComplete }: StepUploadProps) {
    const [isParsing, setIsParsing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const onDrop = useCallback(async (acceptedFiles: File[]) => {
        if (acceptedFiles.length === 0) return;

        setIsParsing(true);
        setError(null);

        try {
            const file = acceptedFiles[0];
            const result = await parseExcel(file);
            onUploadComplete(result);
        } catch (err) {
            console.error(err);
            setError("Failed to parse file. Please ensure it's a valid Excel or CSV.");
        } finally {
            setIsParsing(false);
        }
    }, [onUploadComplete]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
            'application/vnd.ms-excel': ['.xls'],
            'text/csv': ['.csv']
        },
        maxFiles: 1
    });

    return (
        <div className="w-full max-w-2xl mx-auto">
            <div
                {...getRootProps()}
                className={cn(
                    "border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-300",
                    isDragActive
                        ? "border-accent bg-[var(--accent-glow)]"
                        : "border-[var(--border)] bg-[var(--surface)] hover:border-accent hover:bg-[var(--accent-glow)]",
                    isParsing && "opacity-50 pointer-events-none"
                )}
            >
                <input {...getInputProps()} />

                {isParsing ? (
                    <div className="flex flex-col items-center animate-pulse">
                        <Loader2 className="w-10 h-10 mb-4 animate-spin text-accent" />
                        <p className="text-[var(--text)]">Parsing file...</p>
                    </div>
                ) : (
                    <>
                        <Upload className="w-10 h-10 mb-4 mx-auto text-accent" />
                        <p className="text-[var(--text)] text-lg font-medium mb-2">
                            {isDragActive ? "Drop the file here" : "Drag & drop your Excel file here"}
                        </p>
                        <p className="text-[var(--text-dim)] text-sm mb-4">
                            or click to browse
                        </p>
                        <div className="text-xs text-[var(--text-muted)]">
                            Supports .xlsx, .xls, .csv
                        </div>
                    </>
                )}
            </div>

            {error && (
                <div className="mt-4 p-3 bg-[var(--red-dim)] border border-red-200 rounded-lg text-[var(--red)] text-sm text-center">
                    {error}
                </div>
            )}
        </div>
    );
}
