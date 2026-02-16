"use client";

import React, { useState, useMemo } from 'react';
import { Search, BookOpen, PenTool, ClipboardList, Check, X, Plus } from 'lucide-react';
import { RULES, CATEGORIES, Rule } from '@/lib/rules';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';

interface StepRulesProps {
    onNext?: () => void;
}

export function StepRules({ onNext }: StepRulesProps) {
    const {
        selectedRules, customRules,
        addRule, removeRule, addCustomRule, removeCustomRule,
        setStep, taskType
    } = useStore();

    const [search, setSearch] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');
    const [customText, setCustomText] = useState('');

    const filteredRules = useMemo(() => {
        if (taskType === 'enrichment') {
            return RULES.filter(r => r.id === 'date_range_match');
        }

        // For 'check' (default), show all
        let rules = RULES;
        if (activeCategory !== 'All') {
            rules = rules.filter(r => r.category === activeCategory);
        }
        if (search) {
            const q = search.toLowerCase();
            rules = rules.filter(r =>
                r.name.toLowerCase().includes(q) ||
                r.desc.toLowerCase().includes(q) ||
                r.tags.some(t => t.includes(q))
            );
        }
        return rules;
    }, [activeCategory, search, taskType]);

    const toggleRule = (rule: Rule) => {
        const isSelected = selectedRules.some(r => r.id === rule.id);
        if (isSelected) {
            removeRule(rule.id);
        } else {
            addRule(rule);
        }
    };

    const handeAddCustom = () => {
        if (!customText.trim()) return;
        addCustomRule(customText.trim());
        setCustomText('');
    };

    const hasSelection = selectedRules.length > 0 || customRules.length > 0;

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Rule Library Card */}
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 mb-5 hover:border-[var(--border-hover)] transition-colors">
                <div className="flex items-center gap-2 mb-4 text-[15px] font-semibold">
                    <BookOpen className="w-5 h-5 text-accent" />
                    Rule Library — Search & Apply
                </div>

                {/* Search */}
                <div className="relative mb-4">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                    <input
                        type="text"
                        placeholder="Search rules... (e.g., date range, threshold, duplicate)"
                        className="w-full bg-[var(--surface2)] border border-border rounded-xl py-3 pl-11 pr-4 text-sm text-[var(--text)] focus:outline-none focus:border-accent transition-colors placeholder:text-[var(--text-muted)]"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                {/* Categories */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                    <button
                        onClick={() => setActiveCategory('All')}
                        className={cn(
                            "px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all",
                            activeCategory === 'All'
                                ? "bg-[var(--accent-glow)] text-accent border-accent"
                                : "bg-[var(--surface2)] text-[var(--text-dim)] border-[var(--border)] hover:bg-[var(--surface3)]"
                        )}
                    >
                        All ({RULES.length})
                    </button>
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={cn(
                                "px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all",
                                activeCategory === cat
                                    ? "bg-[var(--accent-glow)] text-accent border-accent"
                                    : "bg-[var(--surface2)] text-[var(--text-dim)] border-border hover:bg-[var(--surface3)]"
                            )}
                        >
                            {cat} ({RULES.filter(r => r.category === cat).length})
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[480px] overflow-y-auto pr-1">
                    {filteredRules.length === 0 ? (
                        <div className="col-span-full py-8 text-center text-[var(--text-muted)]">
                            No rules match your search.
                        </div>
                    ) : (
                        filteredRules.map(rule => {
                            const isSelected = selectedRules.some(r => r.id === rule.id);
                            return (
                                <div
                                    key={rule.id}
                                    onClick={() => toggleRule(rule)}
                                    className={cn(
                                        "relative p-4 rounded-xl border cursor-pointer transition-all group",
                                        isSelected
                                            ? "bg-[var(--green-dim)] border-[var(--green)]"
                                            : "bg-[var(--surface2)] border-border hover:border-accent hover:-translate-y-px"
                                    )}
                                >
                                    {isSelected && (
                                        <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-[var(--green)] text-black flex items-center justify-center text-[10px] font-bold shadow-sm">
                                            <Check className="w-3 h-3 stroke-[3]" />
                                        </div>
                                    )}
                                    <div className="font-semibold text-sm mb-1 pr-6">{rule.name}</div>
                                    <div className="text-xs text-[var(--text-dim)] leading-relaxed mb-2">{rule.desc}</div>
                                    <div className="flex flex-wrap gap-1">
                                        {rule.tags.map(tag => (
                                            <span key={tag} className="px-2 py-0.5 rounded-full bg-[var(--surface3)] text-[var(--text-muted)] text-[10px] font-medium">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>

            {/* Custom Rule Card */}
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 mb-5 hover:border-[var(--border-hover)] transition-colors">
                <div className="flex items-center gap-2 mb-4 text-[15px] font-semibold">
                    <PenTool className="w-5 h-5 text-accent" />
                    Custom Rule (Free Text)
                </div>
                <textarea
                    className="w-full min-h-[80px] p-3.5 bg-[var(--surface2)] border border-border rounded-xl text-sm text-[var(--text)] font-mono resize-y focus:outline-none focus:border-accent placeholder:text-[var(--text-muted)] transition-colors"
                    placeholder="Describe your check in plain English..."
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                />
                <div className="mt-4 flex">
                    <button
                        onClick={handeAddCustom}
                        disabled={!customText.trim()}
                        className="flex items-center gap-2 px-3.5 py-1.5 bg-[var(--surface2)] border border-border rounded-lg text-xs font-semibold hover:border-[var(--border-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        <Plus className="w-3.5 h-3.5" />
                        Add Custom Rule
                    </button>
                </div>
            </div>

            {/* Selected Rules Queue */}
            {
                hasSelection && (
                    <div className="bg-[var(--surface)] border border-border rounded-xl p-6 mb-5 animate-in slide-in-from-bottom-2">
                        <div className="flex items-center gap-2 mb-4 text-[15px] font-semibold">
                            <ClipboardList className="w-5 h-5 text-accent" />
                            Selected Rules Queue
                        </div>
                        <div className="space-y-2">
                            {[...selectedRules, ...customRules.map((r, i) => ({ ...r, id: `custom-${i}`, isCustom: true }))].map((rule, idx) => (
                                <div key={rule.id || idx} className="flex items-center gap-3 p-2.5 bg-[var(--surface2)] border border-border rounded-lg text-sm">
                                    <span className="text-accent font-semibold text-xs min-w-[20px]">
                                        #{idx + 1}
                                    </span>
                                    <span className="flex-1 truncate">
                                        {rule.name}
                                    </span>
                                    <button
                                        onClick={() => rule.id.startsWith('custom-')
                                            ? removeCustomRule(idx - selectedRules.length)
                                            : removeRule(rule.id)
                                        }
                                        className="text-[var(--red)] opacity-60 hover:opacity-100 transition-opacity p-1"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )
            }

            {/* Actions */}
            <div className="flex gap-3 mt-6">
                <button
                    onClick={() => setStep(1)}
                    className="px-6 py-2.5 bg-[var(--surface2)] border border-border rounded-xl text-sm font-semibold hover:border-[var(--border-hover)] transition-all"
                >
                    ← Back
                </button>
                <button
                    onClick={() => onNext ? onNext() : setStep(3)}
                    disabled={!hasSelection}
                    className="ml-auto px-6 py-2.5 bg-accent text-white rounded-xl text-sm font-semibold hover:bg-[var(--accent-dim)] disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transition-all flex items-center gap-2"
                >
                    Next: Upload Files →
                </button>
            </div>
        </div>
    );
}
