# Refactor Plan for DnrCore/ClientApp Build

## Goal
Repair the `npm run build` script in the `DnrCore/ClientApp` React application so that it compiles successfully in the upgraded .NET 8.0 solution. The build should be lightweight, use Vite as the bundler, and integrate cleanly with the ASP.NET 8.0 SPA middleware.

## High‑level Steps
1. **Inventory** – Inspect the existing `package.json`, `tsconfig.json`, `vite.config.*` (if any), and the folder layout.
2. **Diagnose** – Run `npm run build` locally to capture the exact error messages. Determine whether the failure is due to missing dependencies, outdated scripts, or incompatible Vite/React versions.
3. **Update Scripts** – Replace any legacy `react-scripts` or `webpack` commands with Vite‑based scripts. Ensure the build script is `vite build`.
4. **Configure Vite** – Create a minimal `vite.config.ts` that:
   * Uses `@vitejs/plugin-react` for JSX/TSX support.
   * Sets `root` to `ClientApp`.
   * Outputs to `wwwroot` (or `ClientApp/dist`) to match ASP.NET’s SPA static file folder.
   * Handles environment variable injection for API URLs.
5. **Dependencies** – Add/upgrade the following packages:
   * `react`, `react-dom`, `@types/react`, `@types/react-dom`
   * `vite`, `@vitejs/plugin-react`
   * `typescript` (if not already present)
   * Any additional devDependencies needed for ESLint/Prettier if desired.
6. **TypeScript Config** – Adjust `tsconfig.json` paths and compiler options to align with Vite’s expectations (e.g., `jsx: react-jsx`).
7. **ASP.NET Integration** – Verify that `Program.cs` uses `app.MapFallbackToFile("index.html")` and `app.UseStaticFiles()` pointing to the correct output directory.
8. **Testing** – Run `npm install` and `npm run build`. Resolve any compile or runtime errors. Ensure the built files are served correctly by the .NET host.
9. **Documentation** – Update `README.md` or project docs to reflect the new build process.

## Deliverables
- Updated `package.json` with Vite scripts.
- `vite.config.ts` (or `vite.config.js`).
- Updated `tsconfig.json` (if required).
- Any missing devDependencies.
- Confirmation that `npm run build` succeeds and the app is served by ASP.NET.

## Timeline
| Phase | Duration | Owner |
|-------|----------|-------|
| Inventory & Diagnosis | 1 day | Dev |
| Script & Vite Setup | 1 day | Dev |
| Dependency & Config Update | 0.5 day | Dev |
| Integration & Testing | 0.5 day | Dev |
| Documentation | 0.5 day | Dev |

---

*Note: The plan assumes that the ASP.NET side has already been refactored to use the SPA middleware. If not, corresponding changes in `Program.cs` will be required.*