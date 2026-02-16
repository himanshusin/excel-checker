# DataCheck Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a production-ready, Next.js-based web application for DataCheck that replicates the high-fidelity HTML prototype and implements the core validation logic described in the PRD.

**Architecture:** 
The application will use Next.js 14+ (App Router) with TypeScript and Tailwind CSS for a strictly responsive and modern UI. 
The core logic (Excel parsing and validation) will run entirely client-side (or server-side via API routes if file size demands it, but client-side for privacy/speed initially as per MVP goals) using `xlsx` and a custom rule engine.
State management will use React Context or Zustand to manage the 4-step wizard flow (Upload -> Rules -> Review -> Results).

**Tech Stack:** Next.js, React, Tailwind CSS, shadcn/ui (for polished components), lucide-react (icons), xlsx (Excel processing).

---

### Task 1: Project Initialization

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.js`
- Create: `tailwind.config.ts`
- Create: `app/layout.tsx`
- Create: `app/page.tsx`

**Step 1: Write the failing test**

```javascript
// scripts/test-setup.js
const fs = require('fs');
if (!fs.existsSync('package.json')) {
  console.error('FAIL: package.json not found');
  process.exit(1);
}
if (!fs.existsSync('tailwind.config.ts')) {
   console.error('FAIL: tailwind.config.ts not found');
   process.exit(1);
}
console.log('PASS: Project structure exists');
```

**Step 2: Run test to verify it fails**

Run: `node scripts/test-setup.js`
Expected: FAIL containing "package.json not found"

**Step 3: Implement minimal code**

Initialize Next.js project with Tailwind:
```bash
npx create-next-app@latest . --typescript --tailwind --eslint
# Install shadcn/ui basics
npx shadcn-ui@latest init
```

**Step 4: Run test to verify it passes**

Run: `node scripts/test-setup.js`
Expected: PASS

**Step 5: Commit**

```bash
git add .
git commit -m "chore: initialize nextjs project with tailwind"
```

---

### Task 2: Implement Layout and Theme

**Files:**
- Modify: `app/globals.css` (Add custom CSS variables from prototype)
- Modify: `app/layout.tsx` (Add font and basic structure)
- Create: `components/ui/header.tsx`
- Create: `components/ui/steps.tsx`

**Step 1: Write the failing test**

```javascript
// scripts/test-theme.js
const fs = require('fs');
const css = fs.readFileSync('app/globals.css', 'utf8');
if (!css.includes('--bg: #0f1117')) {
  console.error('FAIL: Custom theme variables missing');
  process.exit(1);
}
console.log('PASS: Theme variables present');
```

**Step 2: Run test to verify it fails**

Run: `node scripts/test-theme.js`
Expected: FAIL

**Step 3: Implement minimal code**

Copy CSS variables from `datacheck (2).html` to `app/globals.css`.
Create Header and Steps components matching the prototype.

**Step 4: Run test to verify it passes**

Run: `node scripts/test-theme.js`
Expected: PASS

**Step 5: Commit**

```bash
git add app/globals.css components/ui/header.tsx components/ui/steps.tsx
git commit -m "feat: implement dark mode theme and layout"
```

---

### Task 3: File Upload & Parsing Logic (Step 1)

**Files:**
- Create: `lib/excel.ts` (Helper functions for parsing)
- Create: `components/step-upload.tsx`
- Test: `tests/excel.test.ts`

**Step 1: Write the failing test**

```typescript
// tests/excel.test.ts
import { parseExcel } from '../lib/excel';

test('parseExcel throws if file is missing', async () => {
  await expect(parseExcel(null)).rejects.toThrow();
});
```

**Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL (module not found)

**Step 3: Implement minimal code**

Install `xlsx`: `npm install xlsx`
Implement `parseExcel` in `lib/excel.ts` to read file buffer and return sheets/headers.
Build `StepUpload` component with drag-and-drop.

**Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS

**Step 5: Commit**

```bash
git add lib/excel.ts components/step-upload.tsx
git commit -m "feat: implement file upload and parsing"
```

---

### Task 4: Rule Library & Selection (Step 2)

**Files:**
- Create: `lib/rules.ts` (Rule definitions from PRD)
- Create: `components/step-rules.tsx`
- Create: `components/rule-card.tsx`

**Step 1: Write the failing test**

```typescript
// tests/rules.test.ts
import { RULES } from '../lib/rules';
test('Rules library has 35+ rules', () => {
  expect(RULES.length).toBeGreaterThan(30);
});
test('Rules have required fields', () => {
  expect(RULES[0]).toHaveProperty('id');
  expect(RULES[0]).toHaveProperty('logic');
});
```

**Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL

**Step 3: Implement minimal code**

Port `RULES` array from `datacheck (2).html` logic to `lib/rules.ts` as a typed constant.
Implement `StepRules` component to display grid and allow selection.

**Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS

**Step 5: Commit**

```bash
git add lib/rules.ts components/step-rules.tsx components/rule-card.tsx
git commit -m "feat: implement rule library and selection ui"
```

---

### Task 5: Validation Logic Engine (Core)

**Files:**
- Create: `lib/engine.ts` (The actual validation logic)
- Test: `tests/engine.test.ts`

**Step 1: Write the failing test**

```typescript
// tests/engine.test.ts
import { validateRow } from '../lib/engine';

test('validateRow returns PASS for valid data', () => {
  const rule = { logic: 'no_negative', col: 'amount' };
  const row = { amount: 10 };
  expect(validateRow(row, rule)).toBe('PASS');
});

test('validateRow returns FAIL for invalid data', () => {
  const rule = { logic: 'no_negative', col: 'amount' };
  const row = { amount: -5 };
  expect(validateRow(row, rule)).toBe('FAIL');
});
```

**Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL

**Step 3: Implement minimal code**

Implement `validateRow` and `runValidationBatch`.
Handle common logic types: `no_negative`, `threshold_max`, `date_future`, etc.

**Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS

**Step 5: Commit**

```bash
git add lib/engine.ts
git commit -m "feat: implement validation engine core logic"
```

---

### Task 6: Execution & Results View (Steps 3 & 4)

**Files:**
- Create: `components/step-preview.tsx` (Double-check)
- Create: `components/step-results.tsx` (Dashboard)
- Modify: `app/page.tsx` (Integrate all steps)

**Step 1: Write the failing test**

Manually verify UI flow in browser.

**Step 2: Run test to verify it fails**

Browser check: Steps 3 and 4 are empty.

**Step 3: Implement minimal code**

Build `StepPreview` to show sample data.
Build `StepResults` to show summary stats (Total, Pass, Fail) and download button.
Integrate `runValidationBatch` into the flow.

**Step 4: Run test to verify it passes**

Browser check: Full flow works from Upload -> Rules -> Preview -> Results.

**Step 5: Commit**

```bash
git add components/step-preview.tsx components/step-results.tsx app/page.tsx
git commit -m "feat: implement results dashboard and full flow"
```
