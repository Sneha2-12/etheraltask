const Project = require('../models/Project');

const requireMember = async (req, res, next) => {
  try {
    const projectId = req.params.projectId || req.params.id;
    const project = await Project.findById(projectId);

    if (!project) return res.status(404).json({ error: 'Project not found' });

    const member = project.members.find(
      m => m.user.toString() === req.user._id.toString()
    );

    if (!member) {
      return res.status(403).json({ error: 'You are not a member of this project' });
    }

    req.member = member;
    req.project = project;
    next();
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

const requireAdmin = async (req, res, next) => {
  try {
    const projectId = req.params.projectId || req.params.id;
    const project = await Project.findById(projectId);

    if (!project) return res.status(404).json({ error: 'Project not found' });

    const member = project.members.find(
      m => m.user.toString() === req.user._id.toString()
    );

    if (!member) {
      return res.status(403).json({ error: 'You are not a member of this project' });
    }

    if (member.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required for this action' });
    }

    req.member = member;
    req.project = project;
    next();
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { requireMember, requireAdmin };