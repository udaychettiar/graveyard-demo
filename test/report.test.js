const test = require('node:test');
const assert = require('node:assert');
const { line } = require('../src/report');

test('includes the task title', () => {
  assert.match(line({ title: 'Ship it', priority: 1 }), /Ship it/);
});
