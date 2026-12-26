import { existsSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const workflow = readFileSync('.github/workflows/check.yml', 'utf8');

test('actions are pinned to commits, with the version beside them', () => {
  const uses = workflow.match(/uses: .*/g)!;
  expect(uses).toHaveLength(2);
  for (const line of uses) expect(line).toMatch(/^uses: actions\/[\w-]+@[0-9a-f]{40} # v\d+\.\d+\.\d+$/);
});

test('the workflow may only read, and keeps no credentials', () => {
  expect(workflow).toContain('permissions: {}');
  expect(workflow).toContain('permissions:\n      contents: read\n');
  expect(workflow).not.toContain('write');
  expect(workflow).toContain('persist-credentials: false');
});

test('the container is reachable only through the nginx of the server, on the same port', () => {
  const port = /"127\.0\.0\.1:(\d+):80"/.exec(readFileSync('deploy/compose.yml', 'utf8'))?.[1];
  expect(port).toBeTruthy();
  expect(readFileSync('deploy/zoshyt.dev.conf', 'utf8')).toContain(`proxy_pass http://127.0.0.1:${port};`);
  // The folders that browsers keep for a day are real ones
  const cached = /\^\/\(([\w|]+)\)\//.exec(readFileSync('deploy/site.conf', 'utf8'))![1].split('|');
  for (const folder of cached) expect(existsSync(`out/${folder}`), folder).toBe(true);
});
