const Task = require("../models/Task");

// Get All Tasks
const getAllTasks = async () => {
    return await Task.find().sort({ createdAt: -1 });
};

// Get Single Task
const getTaskById = async (id) => {
    return await Task.findById(id);
};

// Create Task
const createTask = async (taskData) => {
    const task = new Task(taskData);
    return await task.save();
};

// Update Task
const updateTask = async (id, taskData) => {
    return await Task.findByIdAndUpdate(
        id,
        taskData,
        { new: true, runValidators: true }
    );
};

// Delete Task
const deleteTask = async (id) => {
    return await Task.findByIdAndDelete(id);
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};