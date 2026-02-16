# Deploying DataCheck to Vercel

Vercel is the creators of Next.js and the easiest way to deploy this application.

## Prerequisites
1.  **GitHub Repository**: Ensure your code is pushed to GitHub (as per previous step).
2.  **Vercel Account**: Sign up at [vercel.com](https://vercel.com).

## Deployment Steps

### 1. Import Project
1.  Go to your [Vercel Dashboard](https://vercel.com/dashboard).
2.  Click **"Add New..."** -> **"Project"**.
3.  Select **"Continue with GitHub"**.
4.  Find your `excel-checker` repository and click **"Import"**.

### 2. Configure Project
Vercel should automatically detect that this is a **Next.js** project.
*   **Framework Preset**: Next.js
*   **Root Directory**: `./` (default)
*   **Build Command**: `next build` (default)
*   **Output Directory**: `.next` (default)
*   **Install Command**: `npm install` (default)

> **Note on Environment Variables**: This application is purely client-side and does not currently require any `.env` variables (e.g., database keys). You can skip the Environment Variables section.

### 3. Deploy
1.  Click **"Deploy"**.
2.  Vercel will clone your repo, install dependencies, and run the build.
3.  Wait ~1-2 minutes for the build to complete.
4.  Once finished, you will see a "Congratulations!" screen with your live URL (e.g., `https://excel-checker-yourname.vercel.app`).

## Continuous Deployment
By default, Vercel sets up **Continuous Deployment**.
*   Every time you `git push` to the `main` branch, Vercel will automatically trigger a new deployment.
*   Pull Requests will generate temporary "Preview URLs" for testing changes before merging.

## Troubleshooting

### "Lockfile Validation Failed"
If you see an error about multiple lockfiles (`package-lock.json` vs `yarn.lock`):
1.  Ensure you consistently use one package manager (npm).
2.  The repository currently contains `package-lock.json`, so Vercel should default to npm.

### "Module Not Found"
If the build fails finding files:
1.  Check that all filename casing matches exactly (e.g., `components/ui/Steps.tsx` vs `steps.tsx`). Git on macOS is case-insensitive, but Linux (Vercel) is case-sensitive.
