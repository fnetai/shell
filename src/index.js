import shell from 'shelljs';

/**
 * Executes a shell command asynchronously and returns the result.
 * The function allows fine-grained control over the execution environment and output handling.
 * 
 * @param {Object|string} args - A command string or an object specifying the command and options.
 * @param {string} [args.cmd] - The shell command to be executed.
 * @param {Object} [args.options] - Options for executing the command.
 * @param {boolean} [args.options.silent=false] - If true, suppresses the output of the command.
 * @param {string} [args.options.cwd] - Sets the current working directory before executing the command.
 * @param {boolean} [args.options.async] - If true, executes the command asynchronously.
 * @param {boolean} [args.wait=true] - If false and options.async is true, the function will not wait for the command to complete.
 * @returns {Promise<Object>} - A promise that resolves with an object containing the result code (`code`), standard output (`stdout`), and standard error (`stderr`).
 */
export default async (args) => {
    const defaultOptions = { silent: false };
    const isStringArgs = typeof args === 'string';
    const command = isStringArgs ? args : args.cmd || `echo "No command provided. Args received: ${JSON.stringify(args)}"`;
    const options = isStringArgs ? defaultOptions : { ...defaultOptions, ...args.options };
    const wait = args.wait !== false;

    if (options.async && !wait) {
        shell.exec(command, options);
        return { code: 0, stdout: 'Command is running in the background.', stderr: '', args };
    }

    return new Promise((resolve, reject) => {
        shell.exec(command, options, (code, stdout, stderr) => {
            const result = { code, stdout, stderr, args };
            code === 0 ? resolve(result) : reject(result);
        });
    });
};