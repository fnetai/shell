---
tags:
  - shell
  - shelljs
  - flownet
  - index
  - node
  - process

summary: |
  The index for `fnetai/shell` (published on npm as `@fnet/shelljs`): a Flownet node wrapping
  `node:child_process` `spawn` with ShellJS-style real-time output streaming, buffered
  `{ code, stdout, stderr }` capture, and Promise, callback, or `async` `ChildProcess` modes.
  Composed across the Flownet CLI builders, commands, and deployers.

queries:
  # Questions
  - "What is @fnet/shelljs (fnetai/shell)?"
  - "How does the Flownet CLI run shell commands?"
  - "Does @fnet/shelljs stream output in real time?"

  # Noun/keyword phrases
  - "@fnet/shelljs"
  - "fnetai/shell"
  - "shell spawn silent async"

  # Imperative/task forms
  - "Run a shell command with real-time streaming and captured stdout/stderr"
---

# `@fnet/shelljs` (`fnetai/shell`)

A Flownet node providing ShellJS-compatible command execution on top of `node:child_process`
`spawn`: it streams `stdout`/`stderr` live unless `silent: true`, captures `{ code, stdout,
stderr }`, and supports Promise, callback, and `async` `ChildProcess` modes.

| Document | What it answers |
|---|---|
| [reference/shell.md](expert/reference/shell.md) | What it is for, the three calling modes, options and return/rejection shapes, where the Flownet CLI composes it, and how to build and test it. |

Sources synced with it: `src/` (the node) and `fnet/` (`targets.yaml`).
