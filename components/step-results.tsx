"use client";

import React, { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import { runChecks, ValidationResults } from '@/lib/engine';
import * as XLSX from 'xlsx';
import { Download, RotateCcw, ArrowLeft, BarChart3, ListFilter } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatCellValue } from '@/lib/format';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export function StepResults() {
    const { files, selectedRules, customRules, setStep, taskType } = useStore();
    const [results, setResults] = useState<ValidationResults | null>(null);

    useEffect(() => {
        // Run full check on mount
        const allRules = [...selectedRules,
        ...customRules.map((c, i) => ({ id: `custom-${i}`, name: c.name, logic: 'custom', desc: c.text, category: 'Custom', tags: [], params: [] }))
        ];
        // Run async to not block render
        setTimeout(() => {
            const res = runChecks(files, allRules);
            setResults(res);
        }, 100);
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    if (!results) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <div className="w-12 h-12 rounded-full border-4 border-[var(--surface3)] border-t-accent animate-spin mb-4"></div>
                <p className="text-[var(--text-dim)]">Processing validation rules...</p>
            </div>
        );
    }

    const allRules = [...selectedRules, ...customRules.map((c, i) => ({ id: `custom-${i}`, name: c.name }))];
    const passedRows = results.rows.filter(r =>
        allRules.every(rule => r[`${rule.id}_Result`] === 'PASS')
    ).length;
    const failedRows = results.totalRows - passedRows;
    const passRate = Math.round((passedRows / results.totalRows) * 100);

    // Prepare chart data
    const isEnrichment = taskType === 'enrichment';

    // Prepare chart data
    const chartData = Object.values(results.ruleStats).map(stat => ({
        name: stat.name.length > 20 ? stat.name.substring(0, 20) + '...' : stat.name,
        pass: stat.pass,
        fail: stat.fail,
        full_name: stat.name
    }));

    const handleDownload = () => {
        // Clean rows for export (remove _rowIdx)
        const exportRows = results.rows.map(({ _rowIdx, ...rest }) => rest);
        const ws = XLSX.utils.json_to_sheet(exportRows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Detailed Results");

        // Summary Sheet
        const summaryData = Object.values(results.ruleStats).map(s => ({
            Rule: s.name,
            [isEnrichment ? 'Enriched' : 'Passed']: s.pass,
            [isEnrichment ? 'Not Enriched' : 'Failed']: s.fail,
            Error: s.error,
            [isEnrichment ? 'Enrichment Rate' : 'Pass Rate']: ((s.pass / (s.pass + s.fail)) * 100).toFixed(1) + '%'
        }));
        const wsSummary = XLSX.utils.json_to_sheet(summaryData);
        XLSX.utils.book_append_sheet(wb, wsSummary, "Summary");

        XLSX.writeFile(wb, isEnrichment ? "Enrichment_Results.xlsx" : "DataCheck_Results.xlsx");
    };

    const handleRestart = () => {
        setStep(1);
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">

            {/* Summary Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mb-6">
                <SummaryCard label="Total Rows" value={results.totalRows} color="text-accent" />
                <SummaryCard label={isEnrichment ? "Enriched" : "Passed"} value={passedRows} color="text-[var(--green)]" />
                <SummaryCard label={isEnrichment ? "Not Enriched" : "Failed"} value={failedRows} color="text-[var(--red)]" />
                <SummaryCard label={isEnrichment ? "Enrichment Rate" : "Pass Rate"} value={`${passRate}%`} color="text-[var(--amber)]" />
            </div>

            {/* Rule Breakdown Chart */}
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 mb-6">
                <div className="flex items-center gap-2 mb-6 text-[15px] font-semibold">
                    <BarChart3 className="w-5 h-5 text-accent" />
                    {isEnrichment ? "Enrichment Status" : "Rule-by-Rule Breakdown"}
                </div>
                <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} layout="vertical" margin={{ left: 20, right: 30 }}>
                            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
                            <XAxis type="number" stroke="var(--text-dim)" fontSize={11} />
                            <YAxis dataKey="name" type="category" stroke="var(--text-dim)" fontSize={11} width={100} />
                            <Tooltip
                                contentStyle={{ backgroundColor: 'var(--surface2)', borderColor: 'hsl(var(--border))', color: 'var(--text)' }}
                                itemStyle={{ fontSize: 12 }}
                                cursor={{ fill: 'var(--surface3)' }}
                            />
                            <Bar dataKey="pass" name={isEnrichment ? "Enriched" : "Passed"} stackId="a" fill="var(--green)" radius={[0, 4, 4, 0]} />
                            <Bar dataKey="fail" name={isEnrichment ? "Not Enriched" : "Failed"} stackId="a" fill="var(--red)" radius={[0, 4, 4, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Detailed Results */}
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 mb-6">
                <div className="flex items-center gap-2 mb-4 text-[15px] font-semibold">
                    <ListFilter className="w-5 h-5 text-accent" />
                    Detailed Results
                </div>
                <div className="overflow-x-auto max-h-[400px] border border-border rounded-lg">
                    <table className="w-full text-xs text-left font-mono">
                        <thead className="bg-[var(--surface3)] text-[var(--text-dim)] sticky top-0">
                            <tr>
                                {Object.keys(results.rows[0] || {}).filter(k => k !== '_rowIdx').map(h => (
                                    <th key={h} className="px-3 py-2 font-medium border-b border-border whitespace-nowrap">
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {results.rows.slice(0, 100).map((row, i) => (
                                <tr key={i} className="hover:bg-[var(--surface3)]">
                                    {Object.entries(row).filter(([k]) => k !== '_rowIdx').map(([k, v], cellIdx) => (
                                        <td key={cellIdx} className={cn(
                                            "px-3 py-2 border-b border-border whitespace-nowrap max-w-[200px] overflow-hidden text-ellipsis",
                                            String(v) === 'PASS' && "text-[var(--green)] font-bold",
                                            String(v) === 'FAIL' && "text-[var(--red)] font-bold",
                                            k.endsWith('_Result') ? "" : "text-[var(--text-dim)]"
                                        )}>
                                            {String(v) === 'PASS' ? (isEnrichment ? '✅ ENRICHED' : '✅ PASS') :
                                                String(v) === 'FAIL' ? (isEnrichment ? '❌ MISSING' : '❌ FAIL') :
                                                    formatCellValue(v)}
                                        </td>
                                    ))}
                                </tr>
                            ))}

                        </tbody>
                    </table>
                    {results.rows.length > 100 && (
                        <div className="text-center py-2 text-xs text-[var(--text-muted)] italic bg-[var(--surface2)]">
                            Showing 100 of {results.rows.length} rows. Download for full report.
                        </div>
                    )}
                </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 mt-6">
                <button
                    onClick={() => setStep(3)}
                    className="px-6 py-2.5 bg-[var(--surface2)] border border-[var(--border)] rounded-xl text-sm font-semibold hover:border-[var(--border-hover)] transition-all flex items-center gap-2"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Change Rules
                </button>

                <button
                    onClick={handleRestart}
                    className="px-6 py-2.5 bg-[var(--surface2)] border border-[var(--border)] rounded-xl text-sm font-semibold hover:border-[var(--border-hover)] transition-all flex items-center gap-2"
                >
                    <RotateCcw className="w-4 h-4" />
                    Start Over
                </button>

                <button
                    onClick={handleDownload}
                    className="ml-auto px-6 py-2.5 bg-accent text-white rounded-xl text-sm font-semibold hover:bg-[var(--accent-dim)] shadow-md hover:shadow-lg transition-all flex items-center gap-2"
                >
                    <Download className="w-4 h-4" />
                    Download Annotated Excel
                </button>
            </div>

        </div>
    );
}

function SummaryCard({ label, value, color }: { label: string, value: string | number, color: string }) {
    return (
        <div className="bg-[var(--surface)] border border-border rounded-xl p-5 text-center">
            <div className={cn("text-[28px] font-bold mb-1", color)}>{value}</div>
            <div className="text-xs text-[var(--text-dim)] uppercase tracking-wide">{label}</div>
        </div>
    );
}
