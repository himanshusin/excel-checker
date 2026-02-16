import { create } from 'zustand';
import { ParseResult } from './excel';
import { Rule } from './rules';

interface SelectedRule extends Rule {
    paramValues?: Record<string, any>;
}

interface CustomRule {
    text: string;
    name: string;
}

interface AppState {
    currentStep: number;
    files: Record<string, ParseResult>;
    selectedRules: SelectedRule[];
    customRules: CustomRule[];

    setStep: (step: number) => void;
    addFile: (file: ParseResult) => void;
    removeFile: (fileName: string) => void;
    resetFiles: () => void;

    taskType: 'enrichment' | 'check' | null;
    setTaskType: (type: 'enrichment' | 'check' | null) => void;

    addRule: (rule: Rule) => void;
    removeRule: (ruleId: string) => void;
    addCustomRule: (text: string) => void;
    removeCustomRule: (index: number) => void;

    hasRules: () => boolean;
}

export const useStore = create<AppState>((set, get) => ({
    currentStep: 1,
    files: {},
    selectedRules: [],
    customRules: [],

    setStep: (step) => set({ currentStep: step }),

    addFile: (file) => set((state) => ({
        files: { ...state.files, [file.fileName]: file }
    })),

    removeFile: (fileName) => set((state) => {
        const newFiles = { ...state.files };
        delete newFiles[fileName];
        return { files: newFiles };
    }),

    resetFiles: () => set({ files: {} }),

    taskType: null,
    setTaskType: (type) => set({ taskType: type }),

    addRule: (rule) => set((state) => {
        if (state.selectedRules.find(r => r.id === rule.id)) return state;
        return { selectedRules: [...state.selectedRules, { ...rule, paramValues: {} }] };
    }),

    removeRule: (ruleId) => set((state) => ({
        selectedRules: state.selectedRules.filter(r => r.id !== ruleId)
    })),

    addCustomRule: (text) => set((state) => ({
        customRules: [...state.customRules, { text, name: `Custom: ${text.substring(0, 40)}...` }]
    })),

    removeCustomRule: (index) => set((state) => ({
        customRules: state.customRules.filter((_, i) => i !== index)
    })),

    hasRules: () => {
        const state = get();
        return state.selectedRules.length > 0 || state.customRules.length > 0;
    }
}));
