const test = require('node:test');
const assert = require('node:assert');
const { addTask, loadTasks } = require('../src/tasks');

test('adds a valid task with an id', () => {
  const result = addTask({ title: 'Ship it', priority: 1 });
  assert.strictEqual(result.ok, true);
  assert.strictEqual(result.task.id.length, 8);
});

test('reports which field is invalid', () => {
  assert.deepStrictEqual(addTask({ title: '', priority: 1 }).errors, ['title']);
});

test('loads tasks from YAML', () => {
  const [first] = loadTasks('tasks:\n  - title: Triage\n    priority: 2\n');
  assert.strictEqual(first.task.title, 'Triage');
});
