import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const workflow = readFileSync('.github/workflows/deploy.yml', 'utf8');
const [head, build, deploy] = workflow.split(/^jobs:\n|^  deploy:\n/m);

test('actions are pinned to commits, with the version beside them', () => {
  const uses = workflow.match(/uses: .*/g)!;
  expect(uses).toHaveLength(5);
  for (const line of uses) expect(line).toMatch(/^uses: actions\/[\w-]+@[0-9a-f]{40} # v\d+\.\d+\.\d+$/);
});

test('only the deploy job may write, and the build keeps no credentials', () => {
  expect(head).toContain('permissions: {}');
  expect(build).toContain('permissions:\n      contents: read\n');
  expect(build).not.toContain('write');
  expect(deploy).toContain('permissions:\n      pages: write\n      id-token: write\n');
  expect(build).toContain('persist-credentials: false');
});
