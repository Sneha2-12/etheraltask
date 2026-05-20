const Project = require("../models/Project");


// create project
const createProject = async (req, res) => {
  try {

    const { title, description, color } = req.body;

    const project = await Project.create({
      title,
      description,
      color,

      owner: req.user.id,

      members: [
        {
          user: req.user.id,
          role: "admin",
        },
      ],
    });

    res.status(201).json(project);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};



// get projects
const getProjects = async (req, res) => {
  try {

    const projects = await Project.find({
      "members.user": req.user.id,
    }).populate("members.user");

    res.json(projects);

  } catch (error) {
    console.log(error);
  }
};

module.exports = {
  createProject,
  getProjects,
};