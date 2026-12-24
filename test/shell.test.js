import { test, expect } from 'bun:test';
import os from 'node:os';
import shell from '../.workspace/bun/dist/default/esm/index.js';

test('resolves { code, stdout, stderr } on exit 0 and forwards env/cwd', async () => {
  const res = await shell('printf "%s" "$FNET_SHELL_TEST_VAL"', {
    silent: true,
    cwd: os.tmpdir(),
    env: { ...process.env, FNET_SHELL_TEST_VAL: 'ok-123' },
  });
  expect(res).toEqual({ code: 0, stdout: 'ok-123', stderr: '' });
});

test('rejects with { code, stdout, stderr } on non-zero exit', async () => {
  let caught;
  try {
    await shell('printf "boom" >&2; exit 7', { silent: true });
  } catch (err) {
    caught = err;
  }
  expect(caught).toEqual({ code: 7, stdout: '', stderr: 'boom' });
});

test('supports callback and async ChildProcess modes', async () => {
  const cbResult = await new Promise((resolve) => {
    const child = shell('printf "hello-cb"', { silent: true }, (code, stdout, stderr) => {
      resolve({ pid: child.pid, code, stdout, stderr });
    });
  });
  expect(cbResult.pid).toBeGreaterThan(0);
  expect(cbResult.code).toBe(0);
  expect(cbResult.stdout).toBe('hello-cb');

  const child = shell('printf "async-ok"', { silent: true, async: true });
  expect(typeof child.on).toBe('function');
  const exitCode = await new Promise((resolve) => child.on('close', resolve));
  expect(exitCode).toBe(0);
});
