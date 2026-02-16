"use client";

import React, { useState, useEffect } from 'react';
import { useStore } from '@/lib/store';
import { runChecks } from '@/lib/engine';
import { Lightbulb, Table as TableIcon, FlaskConical, PlayCircle, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatCellValue } from '@/lib/format';

export function StepPreview() {
    const { files, selectedRules, customRules, setStep } = useStore();
    const [dryRunData, setDryRunData] = useState<any[] | null>(null);
    const [isRunning, setIsRunning] = useState(false);

    // Get primary data sample
    const primaryFile = Object.values(files)[0];
    const primarySheet = primaryFile?.sheets[0];
    const sampleData = primarySheet?.rows.slice(0, 5) || [];
    const headers = primarySheet?.headers || [];

    const handleDryRun = () => {
        setIsRunning(true);
        // Simulate slight delay for effect
        setTimeout(() => {
            const allRules = [...selectedRules,
            ...customRules.map((c, i) => ({ id: `custom-${i}`, name: c.name, logic: 'custom', desc: c.text, category: 'Custom', tags: [], params: [] }))
            ];

            const results = runChecks(files, allRules, 10); // Run on 10 rows
            setDryRunData(results.rows);
            setIsRunning(false);
        }, 600);
    };

    const handleConfirm = () => {
        // Usually would go to results, but we might want to run full check first?
        // For now, assume step 4 triggers full run or we pass data.
        // In prototype, clicking Confirm runs full check and shows Results panel.
        setStep(5);
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Logic Explanation */}
            <div className="bg-[var(--surface2)] border border-accent rounded-xl p-6 mb-5">
                <h4 className="text-[14px] font-semibold text-accent mb-4 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4" />
                    Here's What DataCheck Will Do
                </h4>
                <div className="space-y-3">
                    {[...selectedRules, ...customRules.map(c => ({ name: c.name, desc: c.text }))].map((rule, i) => (
                        <div key={i} className="text-[13px] text-[var(--text-dim)] leading-relaxed">
                            <strong className="text-[var(--text)]">Rule #{i + 1}:</strong> {rule.name} — {rule.desc}
                        </div>
                    ))}
                </div>
            </div>

            {/* Sample Preview */}
            <div className="bg-[var(--surface2)] border border-border rounded-xl p-5 mb-5">
                <h4 className="text-[13px] font-semibold text-[var(--amber)] mb-4 flex items-center gap-2">
                    <TableIcon className="w-4 h-4" />
                    Sample Preview (First 5 Rows)
                </h4>
                <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
                    <table className="w-full text-xs text-left font-mono">
                        <thead className="bg-[var(--surface3)] text-[var(--text-dim)]">
                            <tr>
                                {headers.map(h => (
                                    <th key={h} className="px-3 py-2 font-medium border-b border-border whitespace-nowrap">
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {sampleData.map((row, i) => (
                                <tr key={i} className="hover:bg-[rgba(255,255,255,0.02)]">
                                    {headers.map(h => (
                                        <td key={`${i}-${h}`} className="px-3 py-2 border-b border-border whitespace-nowrap max-w-[200px] overflow-hidden text-ellipsis text-[var(--text)]">
                                            {formatCellValue(row[h])}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Dry Run / Expected Output */}
            {dryRunData && (
                <div className="bg-[var(--surface2)] border border-border rounded-xl p-5 mb-5 animate-in slide-in-from-bottom-2">
                    <h4 className="text-[13px] font-semibold text-[var(--green)] mb-4 flex items-center gap-2">
                        <FlaskConical className="w-4 h-4" />
                        Dry Run Results (10 Rows)
                    </h4>
                    <div className="overflow-x-auto rounded-lg border border-border">
                        <table className="w-full text-xs text-left font-mono">
                            <thead className="bg-[var(--surface3)] text-[var(--text-dim)]">
                                <tr>
                                    {/* Show Original Headers + Result Headers */}
                                    {headers.slice(0, 3).map(h => <th key={h} className="px-3 py-2 font-medium border-b border-border">{h}</th>)}
                                    {/* Dynamic headers from result row would be better, but for now: */}
                                    <th className="px-3 py-2 font-medium border-b border-border text-[var(--cyan)]">Qualifying Rebate Per Unit</th>
                                    <th className="px-3 py-2 font-medium border-b border-border text-accent">...</th>
                                    {[...selectedRules, ...customRules].map((r, i) => (
                                        <th key={i} className="px-3 py-2 font-medium border-b border-border text-accent">
                                            Rule_{i + 1}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {dryRunData.map((row, i) => (
                                    <tr key={i} className="hover:bg-[var(--surface3)]">
                                        {headers.slice(0, 3).map(h => (
                                            <td key={h} className="px-3 py-2 border-b border-border text-[var(--text)]">{formatCellValue(row[h])}</td>
                                        ))}
                                        {/* Enriched Column */}
                                        <td className="px-3 py-2 border-b border-border text-[var(--cyan)] font-semibold">
                                            {formatCellValue(row["Qualifying Rebate Per Unit"])}
                                        </td>
                                        <td className="px-3 py-2 border-b border-border text-[var(--text-dim)]">...</td>
                                        {[...selectedRules, ...customRules.map((c, idx) => ({ id: `custom-${idx}` }))].map((r, ri) => {
                                            const status = row[`${r.id}_Result`] || 'PENDING';
                                            return (
                                                <td key={ri} className={cn(
                                                    "px-3 py-2 border-b border-border font-bold",
                                                    status === 'PASS' ? "text-[var(--green)]" : "text-[var(--red)]"
                                                )}>
                                                    {status === 'PASS' ? '✅ PASS' : '❌ FAIL'}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 mt-6">
                <button
                    onClick={() => setStep(3)}
                    className="px-6 py-2.5 bg-[var(--surface2)] border border-border rounded-xl text-sm font-semibold hover:border-[var(--border-hover)] transition-all flex items-center gap-2"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Edit Rules
                </button>

                <button
                    onClick={handleDryRun}
                    disabled={isRunning}
                    className="px-4 py-2.5 bg-[var(--red-dim)] text-[var(--red)] border border-red-200 rounded-xl text-xs font-semibold hover:bg-red-50 transition-all flex items-center gap-2"
                >
                    {isRunning ? 'Running...' : '🧪 Dry Run (10 rows)'}
                </button>

                <button
                    onClick={handleConfirm}
                    className="ml-auto px-6 py-2.5 bg-[var(--green)] text-black rounded-xl text-sm font-semibold hover:bg-[#45db7d] shadow-md hover:shadow-lg transition-all flex items-center gap-2"
                >
                    <PlayCircle className="w-4 h-4" />
                    Confirm & Run Full Check
                </button>
            </div>
        </div>
    );
}
