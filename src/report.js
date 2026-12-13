const { default: chalk } = require('chalk');

const line = (task) => `${task.priority === 1 ? chalk.red('!') : chalk.gray('-')} ${task.title}`;

module.exports = { line };
