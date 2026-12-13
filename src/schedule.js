const { format } = require('date-fns');
const ms = require('ms');

const formatDue = (date) => format(date, 'MMM d, yyyy');

const dueDate = (start, delay) => new Date(start.getTime() + ms(delay));

module.exports = { formatDue, dueDate };
