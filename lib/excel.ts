import * as XLSX from 'xlsx';

export interface ParsedSheet {
    name: string;
    headers: string[];
    rows: any[];
}

export interface ParseResult {
    fileName: string;
    sheets: ParsedSheet[];
}

export async function parseExcel(file: File): Promise<ParseResult> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (e) => {
            try {
                const data = e.target?.result;
                if (!data) {
                    throw new Error("File is empty");
                }

                const workbook = XLSX.read(data, { type: 'binary', cellDates: true }); // 'binary' for better compat with some older browsers/files, or 'array'

                const sheets: ParsedSheet[] = workbook.SheetNames.map(name => {
                    const sheet = workbook.Sheets[name];
                    // parsing with header:1 gives array of arrays
                    const jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 });

                    if (jsonData.length === 0) {
                        return { name, headers: [], rows: [] };
                    }

                    const headers = (jsonData[0] as string[]) || [];
                    // rows are the rest, mapped to objects if we want, or just keep as arrays
                    // prototype logic used objects keyed by header.
                    const rows = XLSX.utils.sheet_to_json(sheet); // this returns objects

                    return {
                        name,
                        headers,
                        rows
                    };
                });

                resolve({
                    fileName: file.name,
                    sheets
                });
            } catch (err) {
                reject(err);
            }
        };

        reader.onerror = (err) => reject(err);
        reader.readAsBinaryString(file); // or readAsArrayBuffer
    });
}
