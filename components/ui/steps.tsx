
import React from "react";
import { cn } from "@/lib/utils";

interface StepsProps {
    currentStep: number;
}

export function Steps({ currentStep }: StepsProps) {
    const steps = [
        { num: 1, label: "Select Task" },
        { num: 2, label: "Select Rules" },
        { num: 3, label: "Upload File" },
        { num: 4, label: "Preview" },
        { num: 5, label: "Results" },
    ];

    return (
        <div className="flex gap-1 mb-7 p-1.5 bg-[var(--surface)] rounded-xl border border-border overflow-x-auto">
            {steps.map((step) => {
                const isActive = currentStep === step.num;
                const isDone = currentStep > step.num;

                return (
                    <div
                        key={step.num}
                        className={cn(
                            "flex-1 py-2.5 px-3 rounded-lg text-center text-[13px] font-medium flex items-center justify-center gap-2 transition-all duration-200 min-w-fit whitespace-nowrap",
                            isActive && "bg-[var(--accent-glow)] text-accent border border-accent",
                            isDone && "text-[var(--green)]",
                            !isActive && !isDone && "text-[var(--text-muted)]"
                        )}
                    >
                        <div
                            className={cn(
                                "w-5 h-5 rounded-full text-[11px] font-semibold flex items-center justify-center",
                                isActive && "bg-accent text-white",
                                isDone && "bg-[var(--green)] text-black",
                                !isActive && !isDone && "bg-[var(--surface3)] text-[var(--text-muted)]"
                            )}
                        >
                            {isDone ? "✓" : step.num}
                        </div>
                        {step.label}
                    </div>
                );
            })}
        </div>
    );
}
