# Update Log

## Plan (as of current progress)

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

---

## Summary of Completed Work

- Updated all project files to target `.NET 8.0` and modernized package references.
- Replaced legacy SoapCore/WCF middleware with CoreWCF minimal‑API endpoint.
- Rewrote `Program.cs` to use minimal API, SPA static files, and CoreWCF services.
- Created a multi‑stage Dockerfile for .NET 8 + Node 20.
- Switched React build to Vite: added `vite.config.js`, updated `package.json`, and corrected `index.html`.
- Added unit tests for `CalculatorService` and updated test project to `.NET 8`.
- Removed legacy `Startup.cs` and cleaned up old references.

---

## Remaining Tasks

- Verify that the Vite build outputs to the correct folder and is copied into the Docker publish step.
- Run the full Docker build and test the container.
- Ensure the SPA loads correctly and the SOAP endpoint is reachable.
- Commit all changes.

## Summary of Changes

- Removed legacy WCF/SoapCore middleware and controller classes (`Controllers/*`) as they were replaced by the CoreWCF minimal API implementation in `Program.cs`.
- Updated project files to target `.NET 8.0` and modernized package references.
- Added minimal API `Program.cs` that registers CoreWCF services and serves the SPA static files.
- Created a multi‑stage Dockerfile for .NET 8 + Node 20.
- Switched React build to Vite: added `vite.config.js`, updated `package.json`, and corrected `index.html`.
- Added unit tests for `CalculatorService` and updated test project to `.NET 8`.
- Removed old `Startup.cs` and cleaned up obsolete references.

## Summary of Changes
- Updated `DnrCore.csproj` to target .NET 8.0 and use CoreWCF packages 1.9.1.
- Rewrote `Program.cs` to register CoreWCF services and expose `ICalculatorService` via BasicHttpBinding.
- Adjusted Dockerfile to build React with node and .NET SDK steps.
- Updated TestClient to reference System.ServiceModel.Primitives 6.0.0.
- Updated test project to use xUnit and Microsoft.NET.Test.Sdk 17.6.0.
