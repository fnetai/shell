---
tags:
  - shell
  - shelljs
  - reference
  - flownet
  - node
  - process

summary: |
  The reference for `@fnet/shelljs` (`fnetai/shell`): wraps `node:child_process` `spawn`
  with real-time output piping (`silent: false` default) and full stdout/stderr buffering.
  Supports Promise mode (resolves on exit 0, rejects `{ code, stdout, stderr }` on non-zero),
  callback mode `(code, stdout, stderr)`, and `async: true` (`ChildProcess`). Covers contract,
  Flownet CLI composition, and build/test commands.

queries:
  # Questions
  - "What does @fnet/shelljs return on success and failure?"
  - "How do I silence output in @fnet/shelljs?"
  - "How does callback or async mode work in @fnet/shelljs?"
  - "Where does the Flownet CLI use @fnet/shelljs?"

  # Noun/keyword phrases
  - "@fnet/shelljs options silent async cwd env shell"
  - "fnetai/shell Promise ChildProcess"

  # Imperative/task forms
  - "Execute a shell command from a Flownet node and capture exit code, stdout, and stderr"
---

# `@fnet/shelljs` (`fnetai/shell`)

## What it is for

Build steps, deployers, and CLI subcommands need to run external commands while showing live
progress to the terminal and still capturing the exit code, `stdout`, and `stderr`
deterministically. `@fnet/shelljs` (repository `fnetai/shell`, published on npm as
`@fnet/shelljs`) provides that single, ShellJS-compatible `spawn` wrapper with zero external
runtime dependencies.

## Signature and options

```js
import shell from '@fnet/shelljs';

shell(cmd, options = {}, callback);
```

| Parameter | Default | Description |
|---|---|---|
| `cmd` | required | Command string passed to `child_process.spawn`. |
| `options.silent` | `false` | When falsy, pipes `child.stdout` to `process.stdout` and `child.stderr` to `process.stderr` in real time while still buffering both streams. |
| `options.async` | `false` | When `true` (and no `callback`), returns the `ChildProcess` immediately instead of a Promise. |
| `options.shell` | `true` | Passed to `spawn`; defaults to `true`. |
| `...spawnOptions` | — | Any other `child_process.spawn` options (`cwd`, `env`, etc.) are forwarded directly. |
| `callback` | none | Optional `(code, stdout, stderr)` function invoked on `close`. |

## Return value and modes

| Mode | Trigger | Return value |
|---|---|---|
| **Promise** (default) | No `callback`, `async` falsy | `Promise<{ code, stdout, stderr }>` — resolves when `code === 0`, rejects with `{ code, stdout, stderr }` when `code !== 0`. |
| **Callback** | `typeof callback === 'function'` | Returns the `ChildProcess` immediately and invokes `callback(code, stdout, stderr)` on `close`. |
| **Async** | `options.async` truthy (no callback) | Returns the `ChildProcess` immediately. |

## Who composes it

`@fnet/shelljs` is used across the Flownet CLI (`fnetai/cli`):
- **Builders**: `src/builder/api/create-dts/index.js`, `src/builder/api/format-files/index.js`, `src/builder/api/install-npm-packages/index.js`, `src/builder/runtimes/bun/flow-builder.js`.
- **Commands**: `src/fnet-cli/{create,project}-cmd.js`, `src/fnode-cli/{create,project}-cmd.js`.
- **Deployers**: `src/builder/deploy/{atom,gcs,gitlab,npm}/index.js`, `src/builder/deploy/{docker,rust}/deployer.js`.

## Build and test

```bash
# Build ESM and CJS library outputs into .workspace/bun/dist/
fnode build

# Run unit tests against the built ESM output
bun test test
```

The package builds as a library (`app: false`, `cli: false`) on the `node` runtime (moving
to `bun` is tracked in `fnetai/cli#196`).
