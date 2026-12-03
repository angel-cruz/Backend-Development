const router = require('express').Router();
const Project = require('../../models/Project');
const Task = require('../../models/Task');
const authenticate = require('../../utils/auth');
const { ownProject } = require('../../utils/ownership');

router.use(authenticate);

router.post('/', async (req, res) => {
  const { name, description } = req.body || {};
  const project = await Project.create({ name, description, user: req.user.id });
  res.status(201).json(project);
});

router.get('/', async (req, res) => {
  const projects = await Project.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(projects);
});

router.get('/:id', ownProject, (req, res) => {
  res.json(req.project);
});

router.put('/:id', ownProject, async (req, res) => {
  const { name, description } = req.body || {};
  if (name !== undefined) req.project.name = name;
  if (description !== undefined) req.project.description = description;
  await req.project.save();
  res.json(req.project);
});

router.delete('/:id', ownProject, async (req, res) => {
  // Remove child tasks before deleting their parent project.
  await Task.deleteMany({ project: req.project.id });
  await req.project.deleteOne();
  res.status(204).end();
});

module.exports = router;
