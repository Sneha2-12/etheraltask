const Task = require("../models/Task");


// create task
const createTask = async (req, res) => {
  try {

    const task = await Task.create({
      ...req.body,

      createdBy: req.user.id,
    });

    res.status(201).json(task);

  } catch (error) {
    console.log(error);
  }
};



// get tasks
const getTasks = async (req, res) => {
  try {

    const tasks = await Task.find({
      project: req.params.projectId,
    })
    .populate("assignedTo")
    .populate("createdBy");

    res.json(tasks);

  } catch (error) {
    console.log(error);
  }
};

module.exports = {
  createTask,
  getTasks,
};