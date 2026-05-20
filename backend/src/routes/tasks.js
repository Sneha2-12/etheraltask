const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
  createTask,
  getTasks,
} = require("../controllers/taskController");


// routes
router.post("/", auth, createTask);

router.get("/:projectId", auth, getTasks);

module.exports = router;