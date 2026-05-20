const Task = require('../models/Task');
const Project = require('../models/Project');
const ActivityLog = require('../models/ActivityLog');

const getDashboard = async (req, res) => {
  try {
    const userId = req.user._id;

    const projects = await Project.find({ 'members.user': userId });
    const projectIds = projects.map(p => p._id);

    const allTasks = await Task.find({ project: { $in: projectIds } });

    const now = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);

    const my_tasks = await Task.find({
      assignee: userId,
      status: { $ne: 'done' }
    })
      .populate('project', 'name color')
      .sort({ due_date: 1 })
      .limit(10);

    const upcoming_deadlines = await Task.find({
      project: { $in: projectIds },
      due_date: { $gte: now, $lte: nextWeek },
      status: { $ne: 'done' }
    })
      .populate('project', 'name color')
      .populate('assignee', 'name avatar_color')
      .sort({ due_date: 1 })
      .limit(5);

    const recent_activity = await ActivityLog.find({
      project: { $in: projectIds }
    })
      .populate('user', 'name avatar_color')
      .sort({ createdAt: -1 })
      .limit(15);

    res.json({
      stats: {
        total_projects: projectIds.length,
        total_tasks: allTasks.length,
        completed_tasks: allTasks.filter(t => t.status === 'done').length,
        overdue_tasks: allTasks.filter(
          t => t.due_date && new Date(t.due_date) < now && t.status !== 'done'
        ).length
      },
      my_tasks,
      upcoming_deadlines,
      recent_activity,
      status_breakdown: {
        todo: allTasks.filter(t => t.status === 'todo').length,
        in_progress: allTasks.filter(t => t.status === 'in_progress').length,
        review: allTasks.filter(t => t.status === 'review').length,
        done: allTasks.filter(t => t.status === 'done').length
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { getDashboard };