const router = require('express').Router();
const Task = require('../../models/Task');
const authenticate = require('../../utils/auth');
const { ownProject, ownTask } = require('../../utils/ownership');

router.post('/projects/:projectId/tasks', authenticate, ownProject, async (req, res) => {
  const { title, description, status } = req.body || {};
  const task = await Task.create({ title, description, status, project: req.project.id });
  res.status(201).json(task);
});

router.get('/projects/:projectId/tasks', authenticate, ownProject, async (req, res) => {
  const tasks = await Task.find({ project: req.project.id }).sort({ createdAt: -1 });
  res.json(tasks);
});

router.put('/tasks/:taskId', authenticate, ownTask, async (req, res) => {
  const { title, description, status } = req.body || {};
  if (title !== undefined) req.task.title = title;
  if (description !== undefined) req.task.description = description;
  if (status !== undefined) req.task.status = status;
  await req.task.save();
  res.json(req.task);
});

router.delete('/tasks/:taskId', authenticate, ownTask, async (req, res) => {
  await req.task.deleteOne();
  res.status(204).end();
});

module.exports = router;
