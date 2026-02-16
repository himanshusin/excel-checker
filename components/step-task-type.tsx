
"use client";

import React from 'react';
import { useStore } from '@/lib/store';
import { Database, FileSearch } from 'lucide-react';
import { cn } from '@/lib/utils';
import { RULES } from '@/lib/rules';

export function StepTaskType() {
    const { setStep, setTaskType, addRule } = useStore();

    const handleSelect = (type: 'enrichment' | 'check') => {
        setTaskType(type);
        setStep(2); // Move to Rules selection first

        if (type === 'enrichment') {
            // Auto-select the enrichment rule
            const enrichmentRule = RULES.find(r => r.id === 'date_range_match');
            if (enrichmentRule) {
                addRule(enrichmentRule);
            }
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-xl font-semibold text-center mb-8 text-[var(--text)]">
                What would you like to do today?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Enrichment Card */}
                <button
                    onClick={() => handleSelect('enrichment')}
                    className="group relative p-8 bg-[var(--surface)] border border-[var(--border)] rounded-2xl text-left hover:border-accent hover:shadow-lg transition-all duration-300"
                >
                    <div className="mb-6 w-14 h-14 rounded-full bg-[var(--surface2)] flex items-center justify-center group-hover:bg-[var(--accent-glow)] transition-colors">
                        <Database className="w-7 h-7 text-accent" />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--text)] mb-2 group-hover:text-accent transition-colors">
                        Data Enrichment
                    </h3>
                    <p className="text-[var(--text-dim)] text-sm leading-relaxed">
                        Append missing data to your sheet by looking up values from another source.
                        <br /><br />
                        <span className="text-xs uppercase tracking-wide opacity-70 font-semibold bg-[var(--surface3)] px-2 py-1 rounded">
                            Specific Logic: Date Range Match
                        </span>
                    </p>
                </button>

                {/* Data Check Card */}
                <button
                    onClick={() => handleSelect('check')}
                    className="group relative p-8 bg-[var(--surface)] border border-[var(--border)] rounded-2xl text-left hover:border-[var(--green)] hover:shadow-lg transition-all duration-300"
                >
                    <div className="mb-6 w-14 h-14 rounded-full bg-[var(--surface2)] flex items-center justify-center group-hover:bg-[var(--green-dim)] transition-colors">
                        <FileSearch className="w-7 h-7 text-[var(--green)]" />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--text)] mb-2 group-hover:text-[var(--green)] transition-colors">
                        Data Validation
                    </h3>
                    <p className="text-[var(--text-dim)] text-sm leading-relaxed">
                        Verify your data quality using a comprehensive library of rules.
                        <br /><br />
                        <span className="text-xs uppercase tracking-wide opacity-70 font-semibold bg-[var(--surface3)] px-2 py-1 rounded">
                            Includes: Duplicates, Thresholds, Format
                        </span>
                    </p>
                </button>
            </div>
        </div>
    );
}
