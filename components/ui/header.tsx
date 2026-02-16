import React from "react";

export function Header() {
    return (
        <header className="flex items-center gap-3.5 pb-4 mb-7 border-b border-border pt-5">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-lg font-bold text-white shadow-sm">
                DC
            </div>
            <div>
                <h1 className="text-[22px] font-semibold tracking-tight text-[var(--text)]">DataCheck</h1>
            </div>
            <div className="ml-auto text-[13px] text-[var(--text-dim)]">
                Rule-Based Validator
            </div>
        </header>
    );
}
