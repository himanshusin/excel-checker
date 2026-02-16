import { format } from "date-fns";

export function formatCellValue(value: any): string {
    if (value === null || value === undefined) return "";
    if (value instanceof Date) {
        return value.toLocaleDateString(); // or use format(value, 'yyyy-MM-dd') if preferred
    }
    if (typeof value === 'object') {
        return JSON.stringify(value);
    }
    return String(value);
}
