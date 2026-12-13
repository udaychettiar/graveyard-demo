const test = require('node:test');
const assert = require('node:assert');
const { formatDue, dueDate } = require('../src/schedule');

test('formats a due date', () => {
  assert.strictEqual(formatDue(new Date(2026, 11, 13)), 'Dec 13, 2026');
});

test('adds a delay to a start time', () => {
  assert.strictEqual(dueDate(new Date(0), '2h').getTime(), 7200000);
});
