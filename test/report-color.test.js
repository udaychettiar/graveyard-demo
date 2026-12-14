process.env.FORCE_COLOR = '1';

const test = require('node:test');
const assert = require('node:assert');
const { line } = require('../src/report');

test('marks priority 1 tasks with a red exclamation mark', () => {
  assert.strictEqual(
    line({ title: 'Ship it', priority: 1 }),
    '\u001b[31m!\u001b[39m Ship it'
  );
});

test('marks other tasks with a gray dash', () => {
  assert.strictEqual(
    line({ title: 'Tidy up', priority: 2 }),
    '\u001b[90m-\u001b[39m Tidy up'
  );
});
