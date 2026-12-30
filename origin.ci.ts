import { origin } from '@origin/ci';

// Origin CI uses origin.ci.ts, not GitHub Actions YAML.
// GitHub Actions remains in .github/workflows/playwright.yml for GitHub hosts.
origin({
  on: {
    pull_request: { branches: ['main'] },
    push: { branches: ['main'] },
  },
  jobs: {
    test: {
      image: 'node:24',
      timeout: '30m',
      inputs: [
        'src/**',
        'tests/**',
        'data/**',
        'sql/**',
        'package.json',
        'package-lock.json',
        'playwright.config.ts',
        'tsconfig.json',
        'origin.ci.ts',
      ],
      steps: [
        'npm ci',
        'npx playwright install --with-deps chromium',
        'npm test',
      ],
    },
  },
});
