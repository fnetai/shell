import shell from 'shelljs';

/**
 * Async function to execute a shell command.
 * 
 * @param {Object|string} args - Command string or an object containing command details.
 * @param {string} args.cmd - The shell command to execute.
 * @param {Object} [args.options] - ShellJS execution options.
 * @param {boolean} [args.options.silent=false] - If true, suppresses command output.
 * @param {string} [args.options.cwd] - Changes the current working directory before running the command.
 * @param {boolean} [args.options.async] - Returns a child process (useful for background tasks).
 * @param {Function} [args.options.and] - A callback to run after the command finishes.
 * @param {boolean} [args.options.fatal] - If true, throws an error if the command fails.
 * @param {boolean} [args.wait=true] - If false and the async option is set, the function will not wait for the command to finish.
 * @returns {Promise<Object>} - Returns an object containing result code (`code`), stdout (`stdout`), and stderr (`stderr`).
 */
export default async (args) => {
    let cmd;
    let options = { silent: false }; // Default options
    let wait = args.wait !== false; // Default to true

    if (typeof args === 'string') {
        cmd = args;
    } else if (args.cmd) {
        cmd = args.cmd;
        if (args.options) {
            options = { ...options, ...args.options };
        }
    } else {
        cmd = `echo "No command provided. Args received: ${JSON.stringify(args)}"`;
    }

    if (options.async && !wait) {
        shell.exec(cmd, options);
        return Promise.resolve({ code: 0, stdout: 'Command is running in the background.', stderr: '', args });
    } else {
        return new Promise((resolve, reject) => {
            shell.exec(cmd, options, (code, stdout, stderr) => {
                if (code !== 0) {
                    reject({
                        code,
                        stdout,
                        stderr,
                        args
                    });
                } else {
                    resolve({
                        code,
                        stdout,
                        stderr,
                        args
                    });
                }
            });
        });
    }
}