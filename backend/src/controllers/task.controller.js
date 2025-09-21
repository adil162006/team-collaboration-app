import Task from '../models/Task.model.js';
import Project from '../models/Project.model.js';

export const listTasks = async (req, res) => {
  const { projectId } = req.query;
  const filter = projectId ? { project: projectId } : {};
  const tasks = await Task.find(filter).populate('assignee', 'name email').sort({ createdAt: -1 });
  res.json(tasks);
};

export const createTask = async (req, res) => {
  try {
    const { project, title, description, assignee, deadline } = req.body;
    // Ensure user is a member of the project
    const proj = await Project.findById(project);
    if (!proj) return res.status(404).json({ message: 'Project not found' });
    if (!proj.members.map(String).includes(req.user.id)) {
      return res.status(403).json({ message: 'Not a project member' });
    }
    const task = await Task.create({ project, title, description, assignee, deadline, createdBy: req.user.id });

    // Broadcast to project room
    const io = req.app.get('io');
    io.to(`project:${project}`).emit('taskCreated', task);

    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create task' });
  }
};

export const updateTask = async (req, res) => {
  try {
    const updates = req.body;
    const task = await Task.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    const io = req.app.get('io');
    io.to(`project:${task.project}`).emit('taskUpdated', task);
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update task' });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    const io = req.app.get('io');
    io.to(`project:${task.project}`).emit('taskDeleted', { id: task._id });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete task' });
  }
};

