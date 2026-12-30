# CI notes

This starter includes two CI descriptions because the hosts are different.

## GitHub Actions

`.github/workflows/playwright.yml` is a valid GitHub Actions workflow. It installs Node 24, runs `npm ci`, installs Chromium, executes `npm test`, and uploads the HTML report.

GitHub Actions cannot run from this Origin repository until the same code is pushed to a GitHub remote.

## Origin CI

Origin-hosted repositories run checks from `origin.ci.ts`, a TypeScript file that calls `origin()` from `@origin/ci`. Origin CI does not execute `.github/workflows/*.yml`.

The Origin job uses the public `node:24` image, installs dependencies, installs Chromium, and runs the same `npm test` command. Browser OS packages can differ between the GitHub `ubuntu-latest` runner and the Origin `node:24` image; if Chromium fails to launch on Origin, install the missing libraries in that job or switch the image.

`@origin/ci` is supplied by Origin CI at evaluation time. It is not an npm dependency, and `origin.ci.ts` is excluded from `tsconfig.json`.
