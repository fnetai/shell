# @fnet/shell Project Overview

The **@fnet/shell** project is written as a module that provides an interface for executing shell commands directly from JavaScript code. It effectively integrates JavaScript applications with Unix-like shell interpreters, thereby extending the functionality and reach of JavaScript-based applications.

## Main Features

The primary function of the project is to execute a provided shell command. This command can either be provided as a string directly or as part of a larger command object with additional properties defining execution specifics.

The core function of the project supports execution of shell commands:

- Synchronously, where the function will wait for the command to finish executing before returning,
- Asynchronously, where it starts the command execution and returns immediately, optionally without waiting for the command to finish.

Important options that can be provided within the command object include:

1. **silent**: If the function should suppress command output.
2. **cwd**: Changes the current working directory before running the command.
3. **async**: Returns a child process.
4. **and**: A callback to run after the command finishes.
5. **fatal**: If true, throws an error if the command fails.

## Returning Object 

When a command is executed through the @fnet/shell project, it returns a **Promise** that resolves to an object containing:

- `code`: The exit code of the shell command,
- `stdout`: The standard output from the shell command,
- `stderr`: The standard error from the shell command, if any.

## Importance

This Javascript project, by offering the ability to interact with the shell directly, drastically improves the functionality of a JavaScript application as it extends the functionality and capabilities that an application has access to. It can be particularly significant for software that needs to interact with the system on a lower level than what JavaScript natively allows, especially given how platform-agnostic the JavaScript language usually is.