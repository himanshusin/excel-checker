export interface Rule {
    id: string;
    name: string;
    desc: string;
    category: string;
    tags: string[];
    logic: string;
    params: string[];
    disabled?: boolean;
}

export const RULES: Rule[] = [
    // === Date & Time ===
    { id: 'date_range_match', name: 'Date Range Match', desc: "Match 'Eligibility ID' and check if 'Date' falls within 'Start Date' and 'End Date' in the target sheet. If found, append 'Qualifying Rebate Per Unit'.", category: 'Date & Time', tags: ['date', 'range', 'between', 'lookup'], logic: 'date_between', params: ['source_sheet', 'target_sheet', 'key_col', 'date_col', 'start_col', 'end_col', 'append_col'] },
    { id: 'date_not_future', name: 'No Future Dates', desc: 'Flag any date value that is in the future (after today). Catches data entry errors.', category: 'Date & Time', tags: ['date', 'future', 'validation'], logic: 'no_future_date', params: ['sheet', 'date_col'] },
    { id: 'date_sequence', name: 'Date Sequence Check', desc: 'Ensure dates in a column are in chronological order (no out-of-sequence entries).', category: 'Date & Time', tags: ['date', 'order', 'sequence'], logic: 'date_order', params: ['sheet', 'date_col'] },
    { id: 'date_gap', name: 'Date Gap Detection', desc: 'Flag gaps larger than N days between consecutive dates in a column.', category: 'Date & Time', tags: ['date', 'gap', 'missing'], logic: 'date_gap', params: ['sheet', 'date_col', 'max_gap_days'] },
    { id: 'date_overlap', name: 'Date Period Overlap', desc: 'Detect overlapping date periods (start/end pairs) for the same key.', category: 'Date & Time', tags: ['date', 'overlap', 'period'], logic: 'date_overlap', params: ['sheet', 'key_col', 'start_col', 'end_col'] },
    { id: 'date_format', name: 'Date Format Consistency', desc: 'Check all values in a date column are valid dates (no text or mixed formats).', category: 'Date & Time', tags: ['date', 'format', 'consistency'], logic: 'date_format', params: ['sheet', 'date_col'] },

    // === Numeric Checks ===
    { id: 'threshold_upper', name: 'Upper Threshold Check', desc: 'Flag rows where a numeric column exceeds a maximum value.', category: 'Numeric', tags: ['threshold', 'max', 'limit', 'upper'], logic: 'threshold_max', params: ['sheet', 'col', 'max_value'] },
    { id: 'threshold_lower', name: 'Lower Threshold Check', desc: 'Flag rows where a numeric column falls below a minimum value.', category: 'Numeric', tags: ['threshold', 'min', 'limit', 'lower'], logic: 'threshold_min', params: ['sheet', 'col', 'min_value'] },
    { id: 'threshold_range', name: 'Range Threshold', desc: 'Flag values outside an acceptable range [min, max].', category: 'Numeric', tags: ['range', 'threshold', 'between'], logic: 'threshold_range', params: ['sheet', 'col', 'min_value', 'max_value'] },
    { id: 'pct_change', name: '% Change Limit', desc: 'Flag rows where value changes by more than X% compared to a baseline column.', category: 'Numeric', tags: ['percentage', 'change', 'variance'], logic: 'pct_change', params: ['sheet', 'col', 'baseline_col', 'max_pct'] },
    { id: 'negative_check', name: 'No Negative Values', desc: 'Flag any negative values in a numeric column.', category: 'Numeric', tags: ['negative', 'zero', 'positive'], logic: 'no_negative', params: ['sheet', 'col'] },
    { id: 'outlier_zscore', name: 'Outlier Detection (Z-Score)', desc: 'Flag values more than N standard deviations from the mean.', category: 'Numeric', tags: ['outlier', 'zscore', 'statistics', 'anomaly'], logic: 'outlier_z', params: ['sheet', 'col', 'z_threshold'] },
    { id: 'sum_check', name: 'Sum / Total Reconciliation', desc: 'Verify that a total row equals the sum of detail rows for a given column.', category: 'Numeric', tags: ['sum', 'total', 'reconciliation', 'balance'], logic: 'sum_reconcile', params: ['sheet', 'col', 'group_col'] },

    // === Cross-Sheet / Lookup ===
    { id: 'vlookup', name: 'Cross-Sheet Lookup (VLOOKUP)', desc: 'For each key in Sheet A, look up a value from Sheet B. Flag if no match found.', category: 'Cross-Sheet', tags: ['vlookup', 'lookup', 'join', 'match'], logic: 'vlookup', params: ['source_sheet', 'target_sheet', 'key_col', 'lookup_col'] },
    { id: 'cross_sum', name: 'Cross-Sheet Sum Match', desc: 'Sum values from detail sheet grouped by key and compare to summary sheet totals.', category: 'Cross-Sheet', tags: ['sum', 'cross', 'reconcile', 'aggregate'], logic: 'cross_sum', params: ['detail_sheet', 'summary_sheet', 'key_col', 'value_col'] },
    { id: 'key_completeness', name: 'Key Completeness (Both Ways)', desc: 'Every key in Sheet A must exist in Sheet B and vice versa. Flag orphans.', category: 'Cross-Sheet', tags: ['completeness', 'missing', 'orphan', 'key'], logic: 'key_complete', params: ['sheet_a', 'sheet_b', 'key_col_a', 'key_col_b'] },
    { id: 'cross_field_match', name: 'Cross-Sheet Field Match', desc: 'For matching keys, verify that a field in Sheet A equals the corresponding field in Sheet B.', category: 'Cross-Sheet', tags: ['match', 'compare', 'field', 'consistency'], logic: 'cross_field', params: ['sheet_a', 'sheet_b', 'key_col', 'compare_col'] },

    // === Data Quality ===
    { id: 'no_blanks', name: 'No Blank / Null Values', desc: 'Flag any blank or null cells in specified columns.', category: 'Data Quality', tags: ['blank', 'null', 'empty', 'missing', 'completeness'], logic: 'no_blanks', params: ['sheet', 'cols'] },
    { id: 'no_duplicates', name: 'No Duplicate Rows', desc: 'Flag duplicate rows based on one or more key columns.', category: 'Data Quality', tags: ['duplicate', 'unique', 'distinct'], logic: 'no_dupes', params: ['sheet', 'key_cols'] },
    { id: 'allowed_values', name: 'Allowed Values List', desc: 'Check that column values come from a defined list (e.g., status must be Active, Inactive, Pending).', category: 'Data Quality', tags: ['allowed', 'enum', 'list', 'categorical', 'domain'], logic: 'allowed_vals', params: ['sheet', 'col', 'allowed_list'] },
    { id: 'text_length', name: 'Text Length Check', desc: 'Flag text values shorter or longer than expected (min/max character length).', category: 'Data Quality', tags: ['text', 'length', 'string', 'format'], logic: 'text_length', params: ['sheet', 'col', 'min_len', 'max_len'] },
    { id: 'pattern_match', name: 'Pattern / Regex Match', desc: 'Validate column values match a regex pattern (e.g., email, phone, ID format).', category: 'Data Quality', tags: ['pattern', 'regex', 'format', 'email', 'phone'], logic: 'regex_match', params: ['sheet', 'col', 'pattern'] },
    { id: 'data_type_check', name: 'Data Type Consistency', desc: 'Verify all values in a column are the same data type (numeric, text, date).', category: 'Data Quality', tags: ['type', 'consistency', 'mixed', 'numeric', 'text'], logic: 'type_check', params: ['sheet', 'col', 'expected_type'] },
    { id: 'trimmed_check', name: 'Leading/Trailing Spaces', desc: 'Flag values with leading or trailing whitespace that may cause match failures.', category: 'Data Quality', tags: ['spaces', 'trim', 'whitespace', 'clean'], logic: 'trim_check', params: ['sheet', 'col'] },

    // === Energy Efficiency Specific ===
    { id: 'energy_savings_positive', name: 'Savings Must Be Positive', desc: 'Energy savings (kWh, therms) should be positive. Flag zero or negative savings.', category: 'Energy Efficiency', tags: ['savings', 'energy', 'kWh', 'positive'], logic: 'threshold_min', params: ['sheet', 'col', 'min_value'] },
    { id: 'baseline_vs_post', name: 'Baseline > Post Consumption', desc: 'Verify baseline consumption exceeds post-retrofit consumption for each measure.', category: 'Energy Efficiency', tags: ['baseline', 'post', 'consumption', 'retrofit'], logic: 'col_compare', params: ['sheet', 'baseline_col', 'post_col'] },
    { id: 'eul_range', name: 'EUL (Expected Useful Life) Range', desc: 'Check that EUL values are within reasonable bounds (1-30 years typically).', category: 'Energy Efficiency', tags: ['EUL', 'useful life', 'measure', 'program'], logic: 'threshold_range', params: ['sheet', 'col', 'min_value', 'max_value'] },
    { id: 'measure_cost_positive', name: 'Measure Cost Positive', desc: 'Installation/measure costs should be positive values.', category: 'Energy Efficiency', tags: ['cost', 'measure', 'positive', 'installation'], logic: 'threshold_min', params: ['sheet', 'col', 'min_value'] },
    { id: 'incentive_lte_cost', name: 'Incentive ≤ Total Cost', desc: 'Incentive amount should not exceed total project cost.', category: 'Energy Efficiency', tags: ['incentive', 'cost', 'rebate', 'cap'], logic: 'col_lte', params: ['sheet', 'incentive_col', 'cost_col'] },
    { id: 'ntg_range', name: 'NTG Ratio Range (0-1)', desc: 'Net-to-Gross ratio should be between 0 and 1.', category: 'Energy Efficiency', tags: ['NTG', 'net-to-gross', 'ratio', 'program'], logic: 'threshold_range', params: ['sheet', 'col', 'min_value', 'max_value'] },
    { id: 'realization_rate', name: 'Realization Rate Check', desc: 'Realization rate (actual/claimed savings) should be within 0.5 to 1.5.', category: 'Energy Efficiency', tags: ['realization', 'rate', 'savings', 'evaluation'], logic: 'threshold_range', params: ['sheet', 'col', 'min_value', 'max_value'] },
    { id: 'measure_code_valid', name: 'Measure Code Lookup', desc: 'Validate measure codes against a reference list of approved measures.', category: 'Energy Efficiency', tags: ['measure', 'code', 'TRM', 'reference', 'valid'], logic: 'vlookup', params: ['source_sheet', 'target_sheet', 'key_col', 'lookup_col'] },
    { id: 'program_period', name: 'Install Date Within Program Period', desc: 'Verify installation dates fall within the program year start and end dates.', category: 'Energy Efficiency', tags: ['install', 'date', 'program', 'period'], logic: 'date_between', params: ['source_sheet', 'target_sheet', 'key_col', 'date_col', 'start_col', 'end_col', 'append_col'] },
    { id: 'hours_of_use', name: 'Hours of Use Reasonableness', desc: 'Annual hours of use should be between 0 and 8,760 (hours in a year).', category: 'Energy Efficiency', tags: ['hours', 'use', 'HOU', 'annual', '8760'], logic: 'threshold_range', params: ['sheet', 'col', 'min_value', 'max_value'] },
    { id: 'demand_savings', name: 'Demand Savings Check (kW)', desc: 'Demand savings should be positive and proportional to energy savings (kW < kWh/1000).', category: 'Energy Efficiency', tags: ['demand', 'kW', 'savings', 'proportional'], logic: 'threshold_min', params: ['sheet', 'col', 'min_value'] },

    // === Formula / Calculation ===
    { id: 'formula_check', name: 'Column = A × B', desc: 'Verify that a column equals the product of two other columns (e.g., Total = Qty × Price).', category: 'Formula', tags: ['formula', 'multiply', 'product', 'calculation'], logic: 'formula_multiply', params: ['sheet', 'result_col', 'col_a', 'col_b', 'tolerance'] },
    { id: 'formula_sum_cols', name: 'Column = A + B + C', desc: 'Verify a column equals the sum of specified other columns.', category: 'Formula', tags: ['formula', 'sum', 'add', 'calculation'], logic: 'formula_sum', params: ['sheet', 'result_col', 'source_cols', 'tolerance'] },
    { id: 'formula_ratio', name: 'Ratio Check (A/B)', desc: 'Verify a ratio column equals col_A / col_B within tolerance.', category: 'Formula', tags: ['formula', 'ratio', 'division', 'calculation'], logic: 'formula_divide', params: ['sheet', 'result_col', 'numerator_col', 'denominator_col', 'tolerance'] },

    // === Structural ===
    { id: 'row_count_min', name: 'Minimum Row Count', desc: 'Ensure sheet has at least N data rows (catches truncated exports).', category: 'Structural', tags: ['rows', 'count', 'minimum', 'truncated'], logic: 'row_count', params: ['sheet', 'min_rows'] },
    { id: 'header_match', name: 'Expected Headers Present', desc: 'Verify that all expected column headers exist in the sheet.', category: 'Structural', tags: ['header', 'columns', 'schema', 'structure'], logic: 'header_check', params: ['sheet', 'expected_headers'] },
    { id: 'no_merged_cells', name: 'No Merged Cells', desc: 'Flag sheets containing merged cells which break data processing.', category: 'Structural', tags: ['merged', 'cells', 'structure', 'clean'], logic: 'no_merged', params: ['sheet'] }
];

export const CATEGORIES = Array.from(new Set(RULES.map(r => r.category)));
