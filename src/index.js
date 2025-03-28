import { spawn } from 'node:child_process';

/**
 * ShellJS-compatible exec with real-time output via spawn.
 *
 * @param {string} cmd - Command to run.
 * @param {Object} [options] - Options: { async, silent, cwd, env, shell }
 * @param {Function} [callback] - Optional (code, stdout, stderr)
 * @returns {ChildProcess|Promise|undefined}
 */
export default (cmd, options = {}, callback) => {
  const { async, silent, ...spawnOptions } = options;
  const shell = spawnOptions.shell ?? true;

  const child = spawn(cmd, {
    shell,
    ...spawnOptions,
  });

  let stdout = '';
  let stderr = '';

  if (!silent) {
    child.stdout.pipe(process.stdout);
    child.stderr.pipe(process.stderr);
  }

  child.stdout.on('data', (data) => {
    stdout += data.toString();
  });

  child.stderr.on('data', (data) => {
    stderr += data.toString();
  });

  const handleResult = (code) => {
    const result = { code, stdout, stderr };
    if (typeof callback === 'function') {
      callback(code, stdout, stderr);
    }
    return result;
  };

  if (typeof callback === 'function') {
    child.on('close', (code) => handleResult(code));
    return child;
  }

  if (async) {
    return child;
  }

  return new Promise((resolve, reject) => {
    child.on('close', (code) => {
      const res = handleResult(code);
      code === 0 ? resolve(res) : reject(res);
    });
  });
};
