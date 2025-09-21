import Project from '../models/Project.model.js';

export const createProject = async (req, res) => {
  try {
    const { name, description } = req.body;
    const ownerId = req.user.id;
    const project = await Project.create({ name, description, owner: ownerId, members: [ownerId] });
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create project' });
  }
};

export const getMyProjects = async (req, res) => {
  const userId = req.user.id;
  const projects = await Project.find({ members: userId }).sort({ createdAt: -1 });
  res.json(projects);
};

export const getProjectById = async (req, res) => {
  const project = await Project.findById(req.params.id).populate('members', 'name email');
  if (!project) return res.status(404).json({ message: 'Not found' });
  res.json(project);
};

export const addMember = async (req, res) => {
  const { userId } = req.body;
  const project = await Project.findByIdAndUpdate(
    req.params.id,
    { $addToSet: { members: userId } },
    { new: true }
  );
  if (!project) return res.status(404).json({ message: 'Not found' });
  res.json(project);
};

