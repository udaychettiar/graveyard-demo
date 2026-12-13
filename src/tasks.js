const YAML = require('yaml');
const { z } = require('zod');
const { nanoid } = require('nanoid');

const Task = z.object({
  title: z.string().min(1),
  priority: z.number().int().min(1).max(3),
});

function addTask(input) {
  const result = Task.safeParse(input);
  if (!result.success) {
    return { ok: false, errors: result.error.issues.map((e) => e.path.join('.')) };
  }
  return { ok: true, task: { id: nanoid(8), ...result.data } };
}

function loadTasks(text) {
  return YAML.parse(text).tasks.map(addTask);
}

module.exports = { addTask, loadTasks };
