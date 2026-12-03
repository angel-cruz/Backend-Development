const Project = require('../models/Project');
const Task = require('../models/Task');

async function ownProject(req, res, next) {
  const projectId = req.params.projectId || req.params.id;
  const project = await Project.findOne({ _id: projectId, user: req.user.id });
  if (!project) return res.status(404).json({ message: 'Project not found' });
  req.project = project;
  next();
}

async function ownTask(req, res, next) {
  const task = await Task.findById(req.params.taskId);
  if (!task) return res.status(404).json({ message: 'Task not found' });

  const project = await Project.findOne({ _id: task.project, user: req.user.id });
  if (!project) return res.status(404).json({ message: 'Task not found' });
  req.task = task;
  next();
}

module.exports = { ownProject, ownTask };
