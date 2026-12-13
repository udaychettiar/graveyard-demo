const test = require('node:test');
const assert = require('node:assert');
const { latest } = require('../src/releases');

test('picks the highest valid version', () => {
  assert.strictEqual(latest(['1.2.0', 'nope', '1.10.0']), '1.10.0');
});
